from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI

from app import models  # noqa: F401  (registers tables on Base before create_all)
from app.database import Base, engine
from app.routers import goals


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    # Create missing tables at startup. Replaced by Alembic migrations later.
    Base.metadata.create_all(engine)
    yield


app = FastAPI(title="OrganizatorPomysłów API", lifespan=lifespan)
app.include_router(goals.router)


@app.get("/health", tags=["system"])
def health() -> dict[str, str]:
    return {"status": "ok"}
