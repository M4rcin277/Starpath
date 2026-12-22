from fastapi import APIRouter, status

from app.database import DbSession
from app.error_handlers import error_responses
from app.schemas import GoalCreate, GoalRead, GoalUpdate
from app.services import goals as goal_service

router = APIRouter(prefix="/goals", tags=["goals"])


@router.get("", response_model=list[GoalRead])
async def list_goals(db: DbSession):
    return await goal_service.list_goals(db)


@router.post(
    "",
    response_model=GoalRead,
    status_code=status.HTTP_201_CREATED,
    responses=error_responses(409, 422),
)
async def create_goal(data: GoalCreate, db: DbSession):
    return await goal_service.create_goal(db, data)


@router.get("/{goal_id}", response_model=GoalRead, responses=error_responses(404, 422))
async def get_goal(goal_id: int, db: DbSession):
    return await goal_service.get_goal(db, goal_id)


@router.patch("/{goal_id}", response_model=GoalRead, responses=error_responses(404, 409, 422))
async def update_goal(goal_id: int, data: GoalUpdate, db: DbSession):
    return await goal_service.update_goal(db, goal_id, data)


@router.delete(
    "/{goal_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    responses=error_responses(404, 422),
)
async def delete_goal(goal_id: int, db: DbSession) -> None:
    await goal_service.delete_goal(db, goal_id)
