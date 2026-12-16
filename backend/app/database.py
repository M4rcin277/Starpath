import os
from collections.abc import Iterator
from typing import Annotated

from fastapi import Depends
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

# Read from the environment so the database can change without touching code.
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./organizer.db")

# SQLite allows one thread per connection by default; FastAPI uses a thread pool.
connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(DATABASE_URL, connect_args=connect_args)
SessionLocal = sessionmaker(bind=engine, autoflush=False)


class Base(DeclarativeBase):
    pass


def get_db() -> Iterator[Session]:
    """One database session per request, closed automatically afterwards."""
    with SessionLocal() as db:
        yield db


DbSession = Annotated[Session, Depends(get_db)]
