from langchain_openai import OpenAIEmbeddings
from app.core.config import settings

# Initialize the OpenAI Embeddings model
embeddings = OpenAIEmbeddings(
    model="text-embedding-3-small",
    api_key=settings.OPENAI_API_KEY
)

def generate_embedding(text: str) -> list[float]:
    """
    Takes a natural language description (e.g., "Modern home with a pool")
    and converts it into a 1536-dimensional float array.
    """
    return embeddings.embed_query(text)