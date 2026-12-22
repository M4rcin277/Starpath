from collections.abc import Sequence

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.exceptions import ActiveGoalLimitError, GoalNotFoundError
from app.models import Goal, GoalStatus
from app.schemas import GoalCreate, GoalUpdate

MAX_ACTIVE_GOALS = 3


async def list_goals(db: AsyncSession) -> Sequence[Goal]:
    result = await db.scalars(select(Goal).order_by(Goal.created_at))
    return result.all()


async def get_goal(db: AsyncSession, goal_id: int) -> Goal:
    goal = await db.get(Goal, goal_id)
    if goal is None:
        raise GoalNotFoundError()
    return goal


async def create_goal(db: AsyncSession, data: GoalCreate) -> Goal:
    # Nowy cel jest zawsze aktywny, więc liczy się do limitu.
    await ensure_active_limit(db)
    goal = Goal(**data.model_dump())
    db.add(goal)
    await db.commit()
    await db.refresh(goal)
    return goal


async def update_goal(db: AsyncSession, goal_id: int, data: GoalUpdate) -> Goal:
    goal = await get_goal(db, goal_id)
    # Przywrócenie zrobionego lub zarchiwizowanego celu też liczy się do limitu.
    if data.status == GoalStatus.ACTIVE and goal.status != GoalStatus.ACTIVE:
        await ensure_active_limit(db)
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(goal, field, value)
    await db.commit()
    await db.refresh(goal)
    return goal


async def delete_goal(db: AsyncSession, goal_id: int) -> None:
    goal = await get_goal(db, goal_id)
    await db.delete(goal)
    await db.commit()


async def ensure_active_limit(db: AsyncSession) -> None:
    active_count = await db.scalar(
        select(func.count()).select_from(Goal).where(Goal.status == GoalStatus.ACTIVE)
    )
    if active_count >= MAX_ACTIVE_GOALS:
        raise ActiveGoalLimitError()
