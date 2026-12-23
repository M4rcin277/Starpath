import type { SampleGoal } from '../sampleData'
import ProgressLine from './ProgressLine'
import styles from './GoalProgress.module.css'

type GoalProgressProps = {
  goal: SampleGoal
}

function GoalProgress({ goal }: GoalProgressProps) {
  return (
    <div className={styles.goal}>
      <div className={styles.top}>
        <span>{goal.title}</span>
        <span className={styles.soft}>
          {goal.done} z {goal.total}
        </span>
      </div>
      <ProgressLine done={goal.done} total={goal.total} color={goal.color} />
      <span className={styles.soft}>{goal.note}</span>
    </div>
  )
}

export default GoalProgress
