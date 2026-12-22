from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field, field_validator
from pydantic_core import PydanticCustomError

from app.models import DEFAULT_GOAL_COLOR, GoalStatus

HEX_COLOR = r"^#[0-9A-Fa-f]{6}$"


class ErrorResponse(BaseModel):
    code: str
    message: str
    fields: dict[str, str] = {}


class GoalCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    description: str | None = None
    deadline: date | None = None
    color: str = Field(default=DEFAULT_GOAL_COLOR, pattern=HEX_COLOR)


class GoalUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=200)
    description: str | None = None
    deadline: date | None = None
    color: str | None = Field(default=None, pattern=HEX_COLOR)
    status: GoalStatus | None = None

    @field_validator("title", "color", "status")
    @classmethod
    def not_null(cls, value):
        # Te pola są wymagane w bazie, więc jawny null kończy się błędem 422.
        if value is None:
            raise PydanticCustomError("not_null", "Field cannot be null")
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
