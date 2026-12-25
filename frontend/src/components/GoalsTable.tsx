import { Link } from 'react-router'
import type { SampleGoal } from '../sampleData'
import ProgressLine from './ProgressLine'
import styles from './GoalsTable.module.css'

type GoalsTableProps = {
  goals: SampleGoal[]
}

const STATUS_LABELS = {
  active: 'w drodze',
  done: 'zrobiony',
  archived: 'zarchiwizowany',
}

function GoalsTable({ goals }: GoalsTableProps) {
  return (
    // Na wąskim ekranie tabelę można przewijać w bok
    <div className={styles.scroll}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Cel</th>
            <th>Termin</th>
            <th>Postęp</th>
            <th>Następny krok</th>
            <th>Stan</th>
          </tr>
        </thead>
        <tbody>
          {goals.map((goal) => (
            <tr key={goal.id} className={goal.status === 'active' ? undefined : styles.finished}>
              <td>
                <Link to={`/goals/${goal.id}`} className={styles.goal}>
                  <span className={styles.dot} style={{ backgroundColor: goal.color }} />
                  {goal.title}
                </Link>
              </td>
              <td className={styles.soft}>{goal.deadline ?? 'bez terminu'}</td>
              <td className={styles.progress}>
                <span className={styles.soft}>
                  {goal.done} z {goal.total}
                </span>
                <ProgressLine done={goal.done} total={goal.total} color={goal.color} />
              </td>
              <td>{goal.nextStep ?? <span className={styles.soft}>–</span>}</td>
              <td>
                <span className={styles.status}>{STATUS_LABELS[goal.status]}</span>
                <span className={styles.note}>{goal.note}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default GoalsTable
