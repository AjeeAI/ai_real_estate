from fastapi import FastAPI, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from typing import Optional
import asyncpg

from app.core.config import settings
from app.models.property import SearchQuery, PropertyCreate, PropertyUpdate, FavoriteRequest
from app.services.vector_store import generate_embedding
from app.core.db import create_pool, close_pool, get_db

# Supabase Auth Client
from supabase import create_client, Client
supabase_client: Client = create_client(settings.SUPABASE_URL, settings.SUPABASE_KEY)
security = HTTPBearer()

# --- SECURITY DEPENDENCIES ---

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Verifies the Supabase JWT token. (For Buyers & Agents)"""
    try:
        token = credentials.credentials
        auth_response = supabase_client.auth.get_user(token)
        if not auth_response.user:
            raise HTTPException(status_code=401, detail="Invalid token")
        return auth_response.user
    except Exception as e:
        raise HTTPException(status_code=401, detail="Authentication failed")

async def get_current_agent(
    user = Depends(get_current_user), 
    db: asyncpg.Connection = Depends(get_db)
):
    """Verifies the authenticated user specifically has the 'agent' role."""
    query = "SELECT role FROM profiles WHERE id = $1"
    row = await db.fetchrow(query, user.id)
    
    if not row or row['role'] != 'agent':
        raise HTTPException(status_code=403, detail="Access denied. Agent privileges required.")
    return user

# --- LIFECYCLE & APP SETUP ---

@asynccontextmanager
async def lifespan(app: FastAPI):
    await create_pool()
    yield
    await close_pool()

app = FastAPI(title=settings.PROJECT_NAME, lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- PUBLIC ENDPOINTS ---

@app.get("/api/health")
async def health_check():
    return {"status": "online", "message": "LuxeEstate AI Backend is ready."} 

@app.get("/api/properties")
async def get_properties(
    limit: int = 20, 
    lat: Optional[float] = None, 
    lng: Optional[float] = None,
    db: asyncpg.Connection = Depends(get_db)
):
    """Fetches active properties and JOINs the agent's public profile info."""
    try:
        # Base SELECT that grabs the property AND packages the agent profile into a JSON object
        base_select = """
            SELECT p.id, p.agent_id, p.listing_type, p.status, p.price, p.address, 
                   p.city, p.state, p.zip_code, p.beds, p.baths, p.sqft, p.description, 
                   p.image_urls, p.ai_tags, p.lat, p.lng,
                   json_build_object(
                       'full_name', pr.full_name, 'email', pr.email, 
                       'avatar_url', pr.avatar_url, 'phone', pr.phone
                   ) as agent
            FROM properties p
            LEFT JOIN profiles pr ON p.agent_id = pr.id
            WHERE p.status = 'active'
        """
        
        if lat and lng:
            query = base_select + """
                , ST_Distance(p.location, ST_SetSRID(ST_MakePoint($1, $2), 4326)) as distance_meters
                ORDER BY p.location <-> ST_SetSRID(ST_MakePoint($1, $2), 4326) LIMIT $3
            """
            rows = await db.fetch(query, lng, lat, limit)
        else:
            query = base_select + " ORDER BY p.created_at DESC LIMIT $1"
            rows = await db.fetch(query, limit)
            
        return {"status": "success", "results": [dict(row) for row in rows]}
    except Exception as e:
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail="Error fetching properties.")

@app.post("/api/search")
async def semantic_search(request: SearchQuery, db: asyncpg.Connection = Depends(get_db)):
    """AI Vector Search, also returning Agent info."""
    try:
        vector = generate_embedding(request.query)
        vector_str = f"[{','.join(map(str, vector))}]"
        
        query = """
            SELECT p.id, p.agent_id, p.listing_type, p.status, p.price, p.address, 
                   p.city, p.state, p.zip_code, p.beds, p.baths, p.sqft, p.description, 
                   p.image_urls, p.ai_tags, p.lat, p.lng,
                   1 - (p.embedding <=> $1::vector) as similarity_score,
                   json_build_object(
                       'full_name', pr.full_name, 'email', pr.email, 
                       'avatar_url', pr.avatar_url, 'phone', pr.phone
                   ) as agent
            FROM properties p
            LEFT JOIN profiles pr ON p.agent_id = pr.id
            WHERE p.status = 'active'
            ORDER BY p.embedding <=> $1::vector LIMIT 4
        """
        rows = await db.fetch(query, vector_str)
        return {"status": "success", "query": request.query, "results": [dict(row) for row in rows]}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Error performing AI search.")

# --- AGENT ONLY ENDPOINTS (Requires get_current_agent) ---

@app.post("/api/properties")
async def create_property(
    prop: PropertyCreate, 
    db: asyncpg.Connection = Depends(get_db),
    user = Depends(get_current_agent) # <-- LOCKED TO AGENTS
):
    try:
        ai_text = f"{prop.description} Features: {', '.join(prop.ai_tags)}"
        vector = generate_embedding(ai_text)
        vector_str = f"[{','.join(map(str, vector))}]"
        
        query = """
            INSERT INTO properties (
                agent_id, listing_type, price, address, city, state, zip_code, 
                beds, baths, sqft, description, image_urls, ai_tags, lat, lng, location, embedding
            ) VALUES (
                $1, $2::listing_type, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15,
                ST_SetSRID(ST_MakePoint($15, $14), 4326), $16::vector
            ) RETURNING id
        """
        row = await db.fetchrow(
            query, user.id, prop.listing_type, prop.price, prop.address, prop.city, 
            prop.state, prop.zip_code, prop.beds, prop.baths, prop.sqft, prop.description, 
            prop.image_urls, prop.ai_tags, prop.lat, prop.lng, vector_str
        )
        return {"status": "success", "message": "Property published!", "id": str(row['id'])}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Error creating property.")

@app.put("/api/properties/{property_id}")
async def update_property(
    property_id: str, 
    update_data: PropertyUpdate, 
    db: asyncpg.Connection = Depends(get_db),
    user = Depends(get_current_agent) # <-- LOCKED TO AGENTS
):
    try:
        fields, values, idx = [], [], 1
        
        if update_data.price is not None:
            fields.append(f"price = ${idx}"); values.append(update_data.price); idx += 1
        if update_data.status is not None:
            fields.append(f"status = ${idx}"); values.append(update_data.status); idx += 1
        if update_data.description is not None:
            fields.append(f"description = ${idx}"); values.append(update_data.description); idx += 1
            
        if not fields:
            return {"status": "success", "message": "No updates provided."}
            
        values.extend([property_id, user.id])
        query = f"UPDATE properties SET {', '.join(fields)} WHERE id = ${idx} AND agent_id = ${idx+1} RETURNING id"
        
        row = await db.fetchrow(query, *values)
        if not row:
            raise HTTPException(status_code=403, detail="Not authorized to edit this property.")
        return {"status": "success", "message": "Property updated."}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail="Error updating property.")

@app.delete("/api/properties/{property_id}")
async def delete_property(
    property_id: str, 
    db: asyncpg.Connection = Depends(get_db),
    user = Depends(get_current_agent) # <-- LOCKED TO AGENTS
):
    try:
        query = "DELETE FROM properties WHERE id = $1 AND agent_id = $2 RETURNING id"
        row = await db.fetchrow(query, property_id, user.id)
        if not row:
            raise HTTPException(status_code=403, detail="Not authorized or property not found.")
        return {"status": "success", "message": "Property deleted."}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail="Error deleting property.")

# --- BUYER/SAVED ENDPOINTS (Requires get_current_user) ---

@app.post("/api/favorites")
async def toggle_favorite(
    req: FavoriteRequest, 
    db: asyncpg.Connection = Depends(get_db),
    user = Depends(get_current_user) # Standard users can favorite
):
    try:
        check_query = "SELECT id FROM user_favorites WHERE user_id = $1 AND property_id = $2"
        existing = await db.fetchrow(check_query, user.id, req.property_id)
        
        if existing:
            await db.execute("DELETE FROM user_favorites WHERE id = $1", existing['id'])
            return {"status": "success", "message": "Removed from favorites.", "saved": False}
        else:
            await db.execute("INSERT INTO user_favorites (user_id, property_id) VALUES ($1, $2)", user.id, req.property_id)
            return {"status": "success", "message": "Property saved!", "saved": True}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Error toggling favorite.")

@app.get("/api/favorites")
async def get_favorites(
    db: asyncpg.Connection = Depends(get_db),
    user = Depends(get_current_user) # Standard users can view their favorites
):
    try:
        query = """
            SELECT p.id, p.agent_id, p.listing_type, p.status, p.price, p.address, 
                   p.city, p.state, p.zip_code, p.beds, p.baths, p.sqft, p.description, 
                   p.image_urls, p.ai_tags,
                   json_build_object(
                       'full_name', pr.full_name, 'email', pr.email, 
                       'avatar_url', pr.avatar_url, 'phone', pr.phone
                   ) as agent
            FROM properties p
            JOIN user_favorites uf ON p.id = uf.property_id
            LEFT JOIN profiles pr ON p.agent_id = pr.id
            WHERE uf.user_id = $1
            ORDER BY uf.created_at DESC
        """
        rows = await db.fetch(query, user.id)
        return {"status": "success", "results": [dict(row) for row in rows]}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Error fetching favorites.")