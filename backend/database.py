from supabase import create_client, Client
from config import settings
from typing import Generator
import asyncio

# Create Supabase client
supabase: Client = create_client(settings.SUPABASE_URL, settings.SUPABASE_KEY)

def get_supabase_client() -> Client:
    """Get Supabase client instance"""
    return supabase

async def get_db():
    """Dependency to get database client"""
    try:
        yield supabase
    finally:
        # Cleanup if needed
        pass