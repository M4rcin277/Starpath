import type { SampleGoal } from '../sampleData'
import styles from './GoalProgress.module.css'

type GoalProgressProps = {
  goal: SampleGoal
}

function GoalProgress({ goal }: GoalProgressProps) {
  const percent = goal.total === 0 ? 0 : Math.round((goal.done / goal.total) * 100)

  return (
    <div className={styles.goal}>
      <div className={styles.top}>
        <span>{goal.title}</span>
        <span className={styles.soft}>
          {goal.done} z {goal.total}
        </span>
      </div>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${percent}%`, backgroundColor: goal.color }} />
      </div>
      <span className={styles.soft}>{goal.note}</span>
    </div>
  )
}

export default GoalProgress
