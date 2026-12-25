import { Moon } from 'lucide-react'
import { Link } from 'react-router'
import type { SampleStep } from '../sampleData'
import Dot from './Dot'
import Section from './Section'
import TextButton from './TextButton'
import styles from './NowTask.module.css'

type NowTaskProps = {
  title: string
  goal: string
  until: string
  timeLeft: string
  elapsedPercent: number
  steps: SampleStep[]
}

function NowTask({ title, goal, until, timeLeft, elapsedPercent, steps }: NowTaskProps) {
  const doneCount = steps.filter((step) => step.done).length

  return (
    <Section>
      <h2 className={styles.title}>
        <span className={styles.goal}>{goal} /</span> {title}
      </h2>

      <div className={styles.timer}>
        <span className={styles.time}>{timeLeft}</span>
        <Link to="/focus" className={styles.moon} aria-label="Tryb skupienia">
          <Moon size={30} fill="currentColor" />
        </Link>
      </div>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${elapsedPercent}%` }} />
      </div>
      <TextButton>Potrzebuję 15 minut więcej</TextButton>

      <div className={styles.stepsHeader}>
        <span>
          Kroki, {doneCount} z {steps.length} <span className={styles.when}>· Teraz, do {until}</span>
        </span>
        <TextButton accent>Rozplanuj</TextButton>
      </div>
      <ul className={styles.steps}>
        {steps.map((step) => (
          <li key={step.id} className={step.done ? styles.done : undefined}>
            <Dot done={step.done} />
            {step.title}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default NowTask
