"""FastAPI app. Every route lives under /api."""
from fastapi import APIRouter, FastAPI

app = FastAPI(title="Room Booker")
api = APIRouter(prefix="/api")


@api.get("/health")
def health() -> dict:
    return {"status": "ok"}


app.include_router(api)
