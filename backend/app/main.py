from collections.abc import AsyncGenerator
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app import models 
from app.config import CORS_ORIGINS
from app.database import Base, engine
from app.error_handlers import register_error_handlers
from app.routers import goals


@asynccontextmanager
async def lifespan(_app: FastAPI) -> AsyncGenerator[None]:
    # Kod przed yield działa przy starcie serwera, po yield przy zamknięciu.
    async with engine.begin() as conn:
        # create_all nie ma wersji asynchronicznej, więc run_sync wywołuje ją na chwilę synchronicznie.
        await conn.run_sync(Base.metadata.create_all)
    yield
    await engine.dispose()


app = FastAPI(title="OrganizatorPomysłów API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)

register_error_handlers(app)

app.include_router(goals.router)


@app.get("/health", tags=["system"])
def health() -> dict[str, str]:
    return {"status": "ok"}
