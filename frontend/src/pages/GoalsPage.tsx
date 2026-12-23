import { Link } from 'react-router'
import GoalsTable from '../components/GoalsTable'
import Section from '../components/Section'
import TextButton from '../components/TextButton'
import { MAX_ACTIVE_GOALS } from '../constants'
import { sampleGoals } from '../sampleData'
import styles from './GoalsPage.module.css'

const COUNT_WORDS = ['Zero', 'Jeden', 'Dwa', 'Trzy']

function headline(activeCount: number) {
  if (activeCount === 0) return 'Żadnego celu w drodze. Zacznij od jednego.'
  if (activeCount === MAX_ACTIVE_GOALS) return 'Trzy cele w drodze. Komplet.'
  const goalsWord = activeCount === 1 ? 'cel' : 'cele'
  return `${COUNT_WORDS[activeCount]} ${goalsWord} w drodze, miejsce na ${activeCount === 1 ? 'dwa kolejne' : 'trzeci'}.`
}

function GoalsPage() {
  // Na razie przykładowe dane. Cele z API wrócą razem z formularzem nowego celu (krok 2.1 C).
  const activeGoals = sampleGoals.filter((goal) => goal.status === 'active')
  const finishedGoals = sampleGoals.filter((goal) => goal.status !== 'active')
  const hasRoom = activeGoals.length < MAX_ACTIVE_GOALS

  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <h1>{headline(activeGoals.length)}</h1>
        <p className={styles.soft}>Najwyżej trzy cele naraz, żeby żaden nie zgasł.</p>
      </div>

      <GoalsTable goals={activeGoals} />

      {hasRoom && (
        <div className={styles.newGoal}>
          <TextButton accent>Nowy cel</TextButton>
          <Link to="/inbox" className={styles.link}>
            Wybierz pomysł ze skrzynki
          </Link>
        </div>
      )}

      {finishedGoals.length > 0 && (
        <Section title="Ukończone">
          <GoalsTable goals={finishedGoals} />
        </Section>
      )}
    </div>
  )
}

export default GoalsPage
