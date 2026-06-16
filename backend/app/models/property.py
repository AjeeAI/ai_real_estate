from pydantic import BaseModel
from typing import List, Optional

class PropertyBase(BaseModel):
    id: str
    price: str
    address: str
    beds: float
    baths: float
    sqft: str
    image_url: str
    ai_tags: List[str]
    is_rental: bool = False
    featured: bool = False

class PropertyResponse(PropertyBase):
    pass
    
class SearchQuery(BaseModel):
    query: str