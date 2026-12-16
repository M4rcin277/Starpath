from datetime import date, datetime
from enum import StrEnum

from pydantic import BaseModel, ConfigDict, Field, field_validator

HEX_COLOR = r"^#[0-9A-Fa-f]{6}$"


class GoalStatus(StrEnum):
    ACTIVE = "active"
    DONE = "done"
    ARCHIVED = "archived"


class GoalCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    description: str | None = None
    deadline: date | None = None
    color: str = Field(default="#8FB39A", pattern=HEX_COLOR)


class GoalUpdate(BaseModel):
    """All fields optional: PATCH changes only what was sent."""

    title: str | None = Field(default=None, min_length=1, max_length=200)
    description: str | None = None
    deadline: date | None = None
    color: str | None = Field(default=None, pattern=HEX_COLOR)
    status: GoalStatus | None = None

    @field_validator("title", "color", "status")
    @classmethod
    def not_null(cls, value):
        # These columns are required, so an explicit null is rejected (422).
        if value is None:
            raise ValueError("cannot be null")
        return value


class GoalRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    description: str | None
    deadline: date | None
    color: str
    status: GoalStatus
    created_at: datetime
