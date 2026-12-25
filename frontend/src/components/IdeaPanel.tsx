import type { SampleIdea } from '../sampleData'
import PriorityPicker from './PriorityPicker'
import Section from './Section'
import TextButton from './TextButton'
import styles from './IdeaPanel.module.css'

type IdeaPanelProps = {
  idea: SampleIdea
  onPriority: (priority: number) => void
  onPostpone: () => void
  onRestore: () => void
  onDecision: (message: string) => void
}

function formatAge(days: number) {
  if (days === 0) return 'przed chwilą'
  if (days === 1) return 'wczoraj'
  return `${days} dni temu`
}

function IdeaPanel({ idea, onPriority, onPostpone, onRestore, onDecision }: IdeaPanelProps) {
  return (
    <Section>
      <span className={styles.muted}>Złapany {formatAge(idea.ageDays)}</span>
      <h2 className={styles.title}>{idea.title}</h2>
      {idea.note && <p className={styles.note}>{idea.note}</p>}

      <span className={styles.label}>Priorytet</span>
      <PriorityPicker value={idea.priority} onChange={onPriority} />

      <div className={styles.actions}>
        <TextButton accent onClick={() => onDecision('Zrobione: cel czeka na ekranie Cele.')}>
          Zrób z tego cel
        </TextButton>
        <TextButton onClick={() => onDecision('Dodane na dziś.')}>Dodaj na dziś jako zadanie</TextButton>
        {idea.postponed ? (
          <TextButton onClick={onRestore}>Przywróć do skrzynki</TextButton>
        ) : (
          <TextButton onClick={onPostpone}>Odłóż na później</TextButton>
        )}
        <TextButton onClick={() => onDecision('Zgaszone.')}>Zgaś</TextButton>
      </div>
    </Section>
  )
}

export default IdeaPanel
