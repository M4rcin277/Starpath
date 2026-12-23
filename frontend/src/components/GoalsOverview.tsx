import { useState } from 'react'
import { MAX_ACTIVE_GOALS } from '../constants'
import type { SampleGoal } from '../sampleData'
import GoalProgress from './GoalProgress'
import Section from './Section'
import TextField from './TextField'
import styles from './GoalsOverview.module.css'

type GoalsOverviewProps = {
  initialGoals: SampleGoal[]
}

function GoalsOverview({ initialGoals }: GoalsOverviewProps) {
  // Na razie nowy cel dochodzi tylko na ekranie. Zapis przez API zrobimy przy formularzu celu.
  const [goals, setGoals] = useState(initialGoals)

  function addGoal(title: string) {
    const newGoal: SampleGoal = {
      id: Date.now(),
      title,
      done: 0,
      total: 0,
      color: '#8CA8D0',
      note: 'Dodaj pierwszy krok.',
      deadline: null,
      nextStep: null,
      status: 'active',
    }
    setGoals([...goals, newGoal])
  }

  return (
    <Section title="Dokąd zmierzasz">
      <div className={styles.grid}>
        {goals.map((goal) => (
          <GoalProgress key={goal.id} goal={goal} />
        ))}
        {goals.length < MAX_ACTIVE_GOALS && (
          <TextField placeholder="Masz miejsce na trzeci cel" actionLabel="Dodaj" onSubmit={addGoal} />
        )}
      </div>
    </Section>
  )
}

export default GoalsOverview
