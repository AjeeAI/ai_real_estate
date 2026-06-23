from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "LuxeEstate AI"
    FRONTEND_URL: str = "http://localhost:3000"
    
    # Supabase config
    SUPABASE_URL: str = ""
    SUPABASE_KEY: str = ""
    DATABASE_URL: str = ""
    SUPABASE_SERVICE_KEY: str = ""
    
    # LLM config
    OPENAI_API_KEY: str = ""

    class Config:
        env_file = ".env"

settings = Settings()