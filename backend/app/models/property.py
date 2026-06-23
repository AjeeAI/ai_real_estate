from pydantic import BaseModel
from typing import List, Optional

class PropertyBase(BaseModel):
    id: str
    agent_id: str
    listing_type: str # 'buy' or 'rent'
    status: str       # 'active', 'pending', etc.
    price: float
    address: str
    city: str
    state: str
    zip_code: str
    beds: float
    baths: float
    sqft: float
    description: str
    image_urls: List[str]
    ai_tags: List[str]
    lat: Optional[float] = None
    lng: Optional[float] = None

class PropertyResponse(PropertyBase):
    pass
    
class SearchQuery(BaseModel):
    query: str
    
class PropertyCreate(BaseModel):
    """Payload expected from the Next.js Agent Dashboard"""
    agent_id: str
    listing_type: str
    price: float
    address: str
    city: str
    state: str
    zip_code: str
    beds: float
    baths: float
    sqft: float
    description: str
    image_urls: List[str]
    ai_tags: List[str]
    lat: float
    lng: float
    
class PropertyUpdate(BaseModel):
    """Payload for agents editing an existing listing"""
    price: Optional[float] = None
    status: Optional[str] = None
    description: Optional[str] = None

class FavoriteRequest(BaseModel):
    """Payload for buyers saving a property"""
    property_id: str