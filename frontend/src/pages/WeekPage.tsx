import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import TextButton from '../components/TextButton'
import WeekPlan from '../components/WeekPlan'
import { formatMinutes, formatWeekRange, getWeekDays } from '../format'
import { unplannedTasks, weekTasks } from '../sampleData'
import styles from './WeekPage.module.css'

function weekTitle(offset: number) {
  if (offset === 0) return 'Ten tydzień'
  if (offset === 1) return 'Następny tydzień'
  if (offset === -1) return 'Poprzedni tydzień'
  const count = Math.abs(offset)
  const word = count <= 4 ? 'tygodnie' : 'tygodni'
  return offset > 0 ? `Za ${count} ${word}` : `${count} ${word} temu`
}

function WeekPage() {
  // Który tydzień oglądamy: 0 = ten, 1 = następny, -1 = poprzedni
  const [offset, setOffset] = useState(0)
  // Dzisiejsza data zapamiętana raz, przy wejściu na stronę
  const [today] = useState(() => new Date())

  const days = getWeekDays(today, offset)
  const tasks = weekTasks.filter((task) => task.weekOffset === offset)

  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <div className={styles.titleRow}>
          <h1>{weekTitle(offset)}</h1>

          <div className={styles.nav}>
            <button type="button" className={styles.arrow} aria-label="Poprzedni tydzień" onClick={() => setOffset(offset - 1)}>
              <ChevronLeft size={22} />
            </button>
            <span className={styles.range}>{formatWeekRange(days)}</span>
            <button type="button" className={styles.arrow} aria-label="Następny tydzień" onClick={() => setOffset(offset + 1)}>
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        {offset !== 0 && (
          <TextButton accent onClick={() => setOffset(0)}>
            Wróć do tego tygodnia
          </TextButton>
        )}
      </div>

      <WeekPlan days={days} today={today} tasks={tasks} dimmed={offset !== 0} />

      <div className={styles.unplanned}>
        <span className={styles.muted}>Jeszcze bez dnia:</span>
        {unplannedTasks.map((task) => (
          <span key={task.id}>
            {task.title} <span className={styles.muted}>{formatMinutes(task.minutes)}</span>
          </span>
        ))}
        <span className={styles.spread}>
          <TextButton accent>Rozłóż za mnie</TextButton>
        </span>
      </div>
    </div>
  )
}

export default WeekPage
