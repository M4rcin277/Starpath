import { formatMinutes } from '../format'
import type { SampleTask } from '../sampleData'
import Dot from './Dot'
import Section from './Section'
import TextButton from './TextButton'
import styles from './TodayList.module.css'

type TodayListProps = {
  tasks: SampleTask[]
  currentId: number
}

function TodayList({ tasks, currentId }: TodayListProps) {
  function rowClass(task: SampleTask) {
    if (task.id === currentId) return `${styles.row} ${styles.current}`
    if (task.done || task.isBreak) return `${styles.row} ${styles.dim}`
    return styles.row
  }

  return (
    <Section title="Na dziś">
      <ul className={styles.list}>
        {tasks.map((task) => (
          <li key={task.id} className={rowClass(task)}>
            <span className={styles.time}>{task.time}</span>
            <span className={task.done ? `${styles.title} ${styles.crossed}` : styles.title}>{task.title}</span>
            <span className={styles.minutes}>{formatMinutes(task.minutes)}</span>
            {/* Przerwa nie ma kropki, ale zajmuje jej miejsce, żeby kolumny się zgadzały */}
            <span className={styles.status}>{!task.isBreak && <Dot done={task.done} />}</span>
          </li>
        ))}
      </ul>
      <TextButton accent>Dodaj na dziś</TextButton>
    </Section>
  )
}

export default TodayList
