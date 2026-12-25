import { plural } from '../format'
import { skyEstimateError, skyMilestoneDate, skyStreak } from '../sampleData'
import ProgressBars from './ProgressBars'
import Section from './Section'
import styles from './SkyStats.module.css'

type SkyStatsProps = {
  doneSteps: number
}

// Kamienie milowe co 10 gwiazd
const MILESTONE_STEP = 10

function SkyStats({ doneSteps }: SkyStatsProps) {
  const daysToRecord = skyStreak.record - skyStreak.current

  // Np. przy 20 gwiazdach następny kamień to 30, brakuje 10
  const nextMilestone = (Math.floor(doneSteps / MILESTONE_STEP) + 1) * MILESTONE_STEP
  const missing = nextMilestone - doneSteps

  return (
    <div className={styles.stats}>
      <Section title={`${plural(skyStreak.current, ['dzień', 'dni', 'dni'])} z rzędu`}>
        <ProgressBars done={skyStreak.current} total={skyStreak.record} />
        <span className={styles.soft}>Jeszcze {plural(daysToRecord, ['dzień', 'dni', 'dni'])} i wyrównasz rekord.</span>
      </Section>

      <Section title={`Do ${nextMilestone} gwiazd brakuje ${missing}`}>
        <ProgressBars done={MILESTONE_STEP - missing} total={MILESTONE_STEP} color="var(--star)" />
        <span className={styles.soft}>W tym tempie będą około {skyMilestoneDate}.</span>
      </Section>

      <Section title="Coraz lepiej szacujesz czas">
        <span>
          Miesiąc temu pomyłka {skyEstimateError.monthAgo}%, teraz {skyEstimateError.now}%.
        </span>
        <span className={styles.soft}>Zadania trwają coraz bliżej tego, co planujesz.</span>
      </Section>
    </div>
  )
}

export default SkyStats
