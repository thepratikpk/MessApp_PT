
import asyncio
import os
from dotenv import load_dotenv
import asyncpg

# Load env from current directory
load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

DATABASE_URL = os.getenv("DATABASE_URL")

async def migrate():
    print(f"Connecting to DB...")
    # Fix URL for asyncpg if needed (sqlalchemy uses postgresql+asyncpg, asyncpg uses postgresql)
    url = DATABASE_URL.replace("postgresql+asyncpg://", "postgresql://")
    
    conn = await asyncpg.connect(url)
    try:
        print("Adding owner_id column to customers table...")
        await conn.execute("""
            ALTER TABLE customers 
            ADD COLUMN IF NOT EXISTS owner_id INTEGER REFERENCES users(id);
        """)
        print("Migration Successful!")
    except Exception as e:
        print(f"Migration Failed: {e}")
    finally:
        await conn.close()

if __name__ == "__main__":
    asyncio.run(migrate())
