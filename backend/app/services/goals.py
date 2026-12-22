from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Goal, GoalStatus

MAX_ACTIVE_GOALS = 3


async def active_limit_reached(db: AsyncSession) -> bool:
    active_count = await db.scalar(
        select(func.count()).select_from(Goal).where(Goal.status == GoalStatus.ACTIVE)
    )
    return active_count >= MAX_ACTIVE_GOALS
