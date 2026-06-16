from langchain_community.vectorstores import SupabaseVectorStore
from langchain_openai import OpenAIEmbeddings
from app.services.db_client import supabase
from app.core.config import settings

# Initialize the OpenAI Embeddings model
embeddings = OpenAIEmbeddings(model="text-embedding-3-small",
                              api_key=settings.OPENAI_API_KEY)

def get_vector_store() -> SupabaseVectorStore:
    """
    Returns an initialized LangChain SupabaseVectorStore.
    """
    return SupabaseVectorStore(
        client=supabase,
        embedding=embeddings,
        table_name="properties",
        query_name="match_properties"
    )

def search_properties(query: str, top_k: int = 4):
    """
    Helper function to perform a semantic search.
    """
    vector_store = get_vector_store()
    
    # Perform the similarity search
    results = vector_store.similarity_search(query, k=top_k)
    
    # Extract the metadata (the part React cares about) from the LangChain documents
    properties = [doc.metadata for doc in results]
    return properties