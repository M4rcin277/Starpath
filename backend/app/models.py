from datetime import date, datetime
from enum import StrEnum

from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base

DEFAULT_GOAL_COLOR = "#8FB39A"


class GoalStatus(StrEnum):
    ACTIVE = "active"
    DONE = "done"
    ARCHIVED = "archived"


class Goal(Base):
    __tablename__ = "goals"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(200))
    description: Mapped[str | None]
    deadline: Mapped[date | None]
    color: Mapped[str] = mapped_column(String(7), default=DEFAULT_GOAL_COLOR)
    status: Mapped[str] = mapped_column(String(20), default=GoalStatus.ACTIVE)
    created_at: Mapped[datetime] = mapped_column(default=datetime.now)
