export type GoalStatus = 'active' | 'done' | 'archived'

export type Goal = {
  id: number
  title: string
  description: string | null
  deadline: string | null
  color: string
  status: GoalStatus
  created_at: string
}

export type GoalCreate = {
  title: string
  description?: string | null
  deadline?: string | null
  color?: string
}

export type GoalUpdate = {
  title?: string
  description?: string | null
  deadline?: string | null
  color?: string
  status?: GoalStatus
}
