import type { Goal, GoalCreate, GoalUpdate } from './types'

const API_URL = 'http://127.0.0.1:8000/api'

export class ApiError extends Error {
  fields: Record<string, string>

  constructor(message: string, fields: Record<string, string> = {}) {
    super(message)
    this.fields = fields
  }
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message
  }
  // Każdy inny błąd oznacza, że fetch w ogóle nie połączył się z serwerem.
  return 'Nie udało się połączyć z serwerem.'
}

async function request(path: string, method = 'GET', data?: unknown) {
  const response = await fetch(API_URL + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: data ? JSON.stringify(data) : undefined,
  })

  if (!response.ok) {
    const error = await response.json()
    throw new ApiError(error.message, error.fields)
  }

  // 204 oznacza „usunięto”, odpowiedź nie ma treści.
  if (response.status === 204) {
    return null
  }
  return response.json()
}

export function getGoals(): Promise<Goal[]> {
  return request('/goals')
}

export function getGoal(id: number): Promise<Goal> {
  return request(`/goals/${id}`)
}

export function createGoal(data: GoalCreate): Promise<Goal> {
  return request('/goals', 'POST', data)
}

export function updateGoal(id: number, data: GoalUpdate): Promise<Goal> {
  return request(`/goals/${id}`, 'PATCH', data)
}

export function deleteGoal(id: number): Promise<null> {
  return request(`/goals/${id}`, 'DELETE')
}
