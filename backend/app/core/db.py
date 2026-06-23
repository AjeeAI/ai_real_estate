import asyncpg
from app.core.config import settings

# Global variable to hold our connection pool
pool = None

async def create_pool():
    global pool
    pool = await asyncpg.create_pool(dsn=settings.DATABASE_URL, min_size=1, max_size=10)

async def close_pool():
    global pool
    if pool:
        await pool.close()

async def get_db():
    """Dependency to get a connection from the pool"""
    async with pool.acquire() as connection:
        yield connection