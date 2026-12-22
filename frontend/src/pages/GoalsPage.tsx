import { useEffect, useState } from 'react'
import { getErrorMessage, getGoals } from '../api'
import GoalCard from '../components/GoalCard'
import { MAX_ACTIVE_GOALS } from '../constants'
import type { Goal } from '../types'

function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Pusta tablica [] na końcu: kod wykona się raz, gdy ekran pojawi się na stronie.
  useEffect(() => {
    async function loadGoals() {
      try {
        setGoals(await getGoals())
      } catch (error) {
        setError(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
    loadGoals()
  }, [])

  const activeGoals = goals.filter((goal) => goal.status === 'active')
  const otherGoals = goals.filter((goal) => goal.status !== 'active')

  if (loading) {
    return <p className="muted">Wczytuję cele…</p>
  }

  if (error) {
    return <p className="error">{error}</p>
  }

  return (
    <section>
      <header className="page-header">
        <h1>Cele</h1>
        <span className="muted">
          Aktywne: {activeGoals.length} z {MAX_ACTIVE_GOALS}
        </span>
      </header>

      {goals.length === 0 && <p className="muted">Nie masz jeszcze celów.</p>}

      <div className="goal-list">
        {activeGoals.map((goal) => (
          <GoalCard key={goal.id} goal={goal} />
        ))}
      </div>

      {otherGoals.length > 0 && (
        <>
          <h2>Zakończone</h2>
          <div className="goal-list">
            {otherGoals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default GoalsPage
