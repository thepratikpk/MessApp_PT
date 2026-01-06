from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import webhook, customers, simulation, auth, stats

app = FastAPI(title="Mess Management System API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables on startup (for dev simplicity)
@app.on_event("startup")
async def startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

@app.get("/")
def read_root():
    return {"message": "Mess Management System API is running"}

app.include_router(webhook.router)
app.include_router(customers.router)
app.include_router(simulation.router)
app.include_router(auth.router)
app.include_router(stats.router)

if __name__ == "__main__":
    import uvicorn
    # Run the application with hot reloading enabled
    # We use "backend.main:app" because we expect to run this from the project root
    uvicorn.run("backend.main:app", host="localhost", port=8000, reload=True)
