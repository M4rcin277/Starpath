import { Star } from 'lucide-react'
import type { SampleGoal } from '../sampleData'
import styles from './Constellation.module.css'

type ConstellationProps = {
  goal: SampleGoal
  x: number
  y: number
  todaySteps: number
}

function Constellation({ goal, x, y, todaySteps }: ConstellationProps) {
  const isDone = goal.status === 'done'

  // Małe gwiazdki kroków rozkładamy po okręgu wokół gwiazdy celu
  const steps = []
  for (let i = 0; i < goal.done; i++) {
    // Kąt w radianach: pełne koło to 2 * Math.PI, dzielimy je równo na wszystkie kroki
    const angle = (i / goal.done) * 2 * Math.PI
    // Trzy różne odległości na zmianę, żeby nie wyszło równe kółko
    const radius = 50 + (i % 3) * 18
    // Ostatnie zrobione kroki to te dzisiejsze
    const isToday = i >= goal.done - todaySteps

    steps.push(
      <Star
        key={i}
        className={styles.step}
        style={{
          left: `calc(${x}% + ${Math.cos(angle) * radius}px)`,
          top: `calc(${y}% + ${Math.sin(angle) * radius}px)`,
          color: isToday ? 'var(--accent)' : goal.color,
        }}
        size={isToday ? 14 : 9}
        fill="currentColor"
        strokeWidth={0}
      />,
    )
  }

  return (
    <>
      {steps}
      <div className={styles.goal} style={{ left: `${x}%`, top: `${y}%`, color: goal.color }}>
        {/* Ukończony cel to pełna, świecąca gwiazda. Cel w trakcie to sam obrys */}
        <Star
          className={isDone ? styles.glow : undefined}
          size={34}
          fill={isDone ? 'currentColor' : 'none'}
          strokeWidth={isDone ? 0 : 1.5}
        />
        <span className={styles.name}>{goal.title}</span>
        <span className={styles.status}>{isDone ? 'ukończony' : `${goal.done} z ${goal.total}`}</span>
      </div>
    </>
  )
}

export default Constellation
