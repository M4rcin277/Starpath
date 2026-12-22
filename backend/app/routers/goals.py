from fastapi import APIRouter, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import DbSession
from app.models import Goal, GoalStatus
from app.schemas import GoalCreate, GoalRead, GoalUpdate
from app.services.goals import active_limit_reached

router = APIRouter(prefix="/goals", tags=["goals"])


async def get_goal_or_404(db: AsyncSession, goal_id: int) -> Goal:
    goal = await db.get(Goal, goal_id)
    if goal is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Goal not found")
    return goal


@router.get("", response_model=list[GoalRead])
async def list_goals(db: DbSession):
    result = await db.scalars(select(Goal).order_by(Goal.created_at))
    return result.all()


@router.post("", response_model=GoalRead, status_code=status.HTTP_201_CREATED)
async def create_goal(data: GoalCreate, db: DbSession):
    # Nowy cel jest zawsze aktywny, więc liczy się do limitu.
    if await active_limit_reached(db):
        raise HTTPException(status.HTTP_409_CONFLICT, detail="Active goal limit reached")
    goal = Goal(**data.model_dump())
    db.add(goal)
    await db.commit()
    await db.refresh(goal)
    return goal


@router.get("/{goal_id}", response_model=GoalRead)
async def get_goal(goal_id: int, db: DbSession):
    return await get_goal_or_404(db, goal_id)


@router.patch("/{goal_id}", response_model=GoalRead)
async def update_goal(goal_id: int, data: GoalUpdate, db: DbSession):
    goal = await get_goal_or_404(db, goal_id)
    # Przywrócenie zrobionego lub zarchiwizowanego celu też liczy się do limitu.
    is_reactivation = data.status == GoalStatus.ACTIVE and goal.status != GoalStatus.ACTIVE
    if is_reactivation and await active_limit_reached(db):
        raise HTTPException(status.HTTP_409_CONFLICT, detail="Active goal limit reached")
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(goal, field, value)
    await db.commit()
    await db.refresh(goal)
    return goal


@router.delete("/{goal_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_goal(goal_id: int, db: DbSession) -> None:
    goal = await get_goal_or_404(db, goal_id)
    await db.delete(goal)
    await db.commit()
