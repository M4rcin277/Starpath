import type { GoalStatus } from './types'

export const MAX_ACTIVE_GOALS = 3

export const GOAL_STATUS_LABELS: Record<GoalStatus, string> = {
  active: 'aktywny',
  done: 'zrobiony',
  archived: 'zarchiwizowany',
}
