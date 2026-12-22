import { Link } from 'react-router'
import { GOAL_STATUS_LABELS } from '../constants'
import { formatDate } from '../format'
import type { Goal } from '../types'

type GoalCardProps = {
  goal: Goal
}

function GoalCard({ goal }: GoalCardProps) {
  return (
    <Link to={`/goals/${goal.id}`} className={`goal-card goal-card--${goal.status}`}>
      <span className="goal-dot" style={{ backgroundColor: goal.color }} />
      <span className="goal-card-title">{goal.title}</span>
      <span className="muted">
        {goal.deadline ? `do ${formatDate(goal.deadline)}` : 'bez terminu'}
      </span>
      <span className="muted">{GOAL_STATUS_LABELS[goal.status]}</span>
    </Link>
  )
}

export default GoalCard
