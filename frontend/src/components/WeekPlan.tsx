import { formatMinutes } from '../format'
import type { SampleWeekTask } from '../sampleData'
import styles from './WeekPlan.module.css'

type WeekPlanProps = {
  days: Date[]
  today: Date
  tasks: SampleWeekTask[]
  dimmed: boolean
}

const DAY_NAMES = ['pon', 'wt', 'śr', 'czw', 'pt', 'sob', 'nd']

function WeekPlan({ days, today, tasks, dimmed }: WeekPlanProps) {
  return (
    <div className={dimmed ? `${styles.week} ${styles.dimmed}` : styles.week}>
      {days.map((day, index) => {
        const dayTasks = tasks.filter((task) => task.weekday === index)
        const isToday = day.toDateString() === today.toDateString()

        return (
          <div key={day.toDateString()} className={styles.day}>
            <div className={isToday ? `${styles.date} ${styles.today}` : styles.date}>
              {day.getDate()} <span className={styles.name}>{DAY_NAMES[index]}</span>
            </div>
            {dayTasks.length === 0 && <span className={styles.free}>wolne</span>}

            <ul className={styles.tasks}>
              {dayTasks.map((task) => (
                <li key={task.id} className={styles.task}>
                  <span className={styles.square} style={{ backgroundColor: task.color }} />
                  <span>
                    {task.title}
                    <span className={styles.minutes}>{formatMinutes(task.minutes)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

export default WeekPlan
