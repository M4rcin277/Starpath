import { Moon } from 'lucide-react'
import { Link } from 'react-router'
import FocusRing from '../components/FocusRing'
import TextButton from '../components/TextButton'
import TextField from '../components/TextField'
import { currentTask } from '../sampleData'
import styles from './FocusPage.module.css'

function FocusPage() {
  // Na razie bez odliczania: czas i postęp z przykładowego zadania. Licznik dojdzie w następnym kroku.
  const { title, timeLeft, elapsedPercent, steps } = currentTask
  const stepIndex = steps.findIndex((step) => !step.done)
  const currentStep = steps[stepIndex]

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.back}>
        Wróć do planu dnia
      </Link>

      <FocusRing progress={elapsedPercent / 100} color="var(--accent)">
        <Moon className={styles.moon} size={28} fill="currentColor" />
        <span className={styles.time}>{timeLeft}</span>
        {/* div wyśrodkowuje przycisk, bo TextButton sam ustawia się do lewej */}
        <div>
          <TextButton accent>Start</TextButton>
        </div>
      </FocusRing>

      <div className={styles.task}>
        <h1>{title}</h1>
        {currentStep && (
          <p className={styles.soft}>
            Teraz: {currentStep.title}, krok {stepIndex + 1} z {steps.length}
          </p>
        )}
        <div className={styles.actions}>
          <TextButton>Zrobione, następny krok</TextButton>
          <TextButton>Zrób przerwę 15 min</TextButton>
        </div>
      </div>

      <div className={styles.idea}>
        <TextField placeholder="Coś wpadło do głowy? Zapisz i wróć do pracy" actionLabel="Zapisz" onSubmit={() => {}} />
      </div>
    </div>
  )
}

export default FocusPage
