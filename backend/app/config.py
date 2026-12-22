import os
from pathlib import Path

# Folder backend/, niezależnie od tego, skąd uruchomiono serwer.
BASE_DIR = Path(__file__).resolve().parent.parent

DATABASE_URL = os.getenv(
    "DATABASE_URL", f"sqlite+aiosqlite:///{(BASE_DIR / 'organizer.db').as_posix()}"
)

# Adresy frontendu oddzielone przecinkami.
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
