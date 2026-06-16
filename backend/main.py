from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.models.property import SearchQuery
from app.services.vector_store import search_properties

app = FastAPI(title=settings.PROJECT_NAME)

# Configure CORS so Next.js (Port 3000) can talk to FastAPI (Port 8000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
async def health_check():
    """Simple endpoint to verify the backend is running."""
    return {"status": "online", "message": "LuxeEstate AI Backend is ready."}

@app.post("/api/search")
async def semantic_search(request: SearchQuery):
    """
    Takes a natural language query, embeds it via OpenAI, 
    and searches Supabase for semantic matches.
    """
    try:
        # We call the function we built earlier in vector_store.py
        results = search_properties(query=request.query, top_k=4)
        
        return {
            "status": "success",
            "query": request.query,
            "results": results
        }
    except Exception as e:
        print(f"Search error: {e}")
        raise HTTPException(status_code=500, detail="Error performing semantic search")