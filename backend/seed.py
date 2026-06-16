import sys
from app.services.vector_store import get_vector_store

def seed_database():
    print("Initializing Supabase Vector Store connection...")
    vector_store = get_vector_store()

    # The data we want to display on the React frontend
    dummy_properties = [
        {
            "id": "1",
            "price": "$12,500,000",
            "address": "1234 Trousdale Estates, Beverly Hills, CA 90210",
            "beds": 5,
            "baths": 7,
            "sqft": "8,500",
            "image_url": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
            "ai_tags": ["Panoramic Views", "Smart Home"],
            "featured": True,
            "is_rental": False
        },
        {
            "id": "2",
            "price": "$8,950,000",
            "address": "889 Benedict Canyon Dr, Beverly Hills, CA 90210",
            "beds": 6,
            "baths": 5.5,
            "sqft": "7,200",
            "image_url": "https://images.unsplash.com/photo-1600607687931-cebf0746e48e?q=80&w=800&auto=format&fit=crop",
            "ai_tags": ["Quiet Neighborhood", "Historic Charm"],
            "featured": False,
            "is_rental": False
        },
        {
            "id": "r1",
            "price": "$25,000 / mo",
            "address": "1001 High Tower Rd, Beverly Hills, CA 90210",
            "beds": 4,
            "baths": 4.5,
            "sqft": "4,200",
            "image_url": "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1000&auto=format&fit=crop",
            "ai_tags": ["Fully Furnished", "Pet Friendly"],
            "featured": True,
            "is_rental": True
        }
    ]

    texts = []
    metadatas = []

    print("Formatting data for AI consumption...")
    for p in dummy_properties:
        # 1. Create the string that OpenAI will read and vectorize
        # We want to be highly descriptive so semantic search works beautifully.
        property_type = "rental lease" if p['is_rental'] else "home for sale"
        content = f"A luxury {property_type} located at {p['address']}. Price is {p['price']}. It features {p['beds']} bedrooms, {p['baths']} bathrooms, spanning {p['sqft']} square feet. Key highlights include: {', '.join(p['ai_tags'])}."
        
        texts.append(content)
        
        # 2. Store the raw dictionary as metadata for the React UI
        metadatas.append(p)

    print(f"Generating embeddings for {len(texts)} properties and uploading to Supabase...")
    # This single LangChain function calls the OpenAI API to embed the text, 
    # and then calls Supabase to insert the text, metadata, and vectors into the DB!
    vector_store.add_texts(texts=texts, metadatas=metadatas)
    
    print("Success! Your database is now seeded with vector data.")

if __name__ == "__main__":
    seed_database()