import type { SampleIdea } from '../sampleData'
import Dot from './Dot'
import ProgressBars from './ProgressBars'
import styles from './IdeaList.module.css'

type IdeaListProps = {
  ideas: SampleIdea[]
  selectedId: number | null
  onSelect: (id: number) => void
}

// Pomysł starszy niż 30 dni bez decyzji przygasa
const OLD_AFTER_DAYS = 30

function IdeaList({ ideas, selectedId, onSelect }: IdeaListProps) {
  return (
    <ul className={styles.list}>
      {ideas.map((idea) => {
        let className = styles.idea
        if (idea.ageDays > OLD_AFTER_DAYS) className += ` ${styles.old}`
        if (idea.id === selectedId) className += ` ${styles.selected}`

        return (
          <li key={idea.id}>
            {/* draggable: pomysł można złapać i upuścić na folderze. Przekazujemy tylko jego id */}
            <button
              type="button"
              className={className}
              onClick={() => onSelect(idea.id)}
              draggable
              onDragStart={(event) => event.dataTransfer.setData('text/plain', String(idea.id))}
            >
              <Dot done={idea.ageDays <= OLD_AFTER_DAYS} />
              <span className={styles.title}>{idea.title}</span>
              {idea.priority !== null && (
                <span className={styles.priority}>
                  <ProgressBars done={idea.priority} total={5} />
                </span>
              )}
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default IdeaList
