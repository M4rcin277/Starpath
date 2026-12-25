import { Star } from 'lucide-react'
import type { SampleBoardCard } from '../sampleData'
import styles from './BoardCard.module.css'

// Rozmiar kartki. BoardLinks korzysta z niego, żeby nitka zaczynała się na środku kartki
export const CARD_WIDTH = 200
export const CARD_HEIGHT = 70

const TYPE_LABELS = {
  goal: 'Cel',
  step: 'Krok',
  idea: 'Pomysł',
  note: 'Notatka',
}

type BoardCardProps = {
  card: SampleBoardCard
}

function BoardCard({ card }: BoardCardProps) {
  const style = {
    left: card.x,
    top: card.y,
    width: CARD_WIDTH,
    minHeight: CARD_HEIGHT,
    // Cel ma tło w swoim kolorze, reszta kartek bierze kolor z CSS
    backgroundColor: card.color,
  }

  return (
    <div className={`${styles.card} ${styles[card.type]}`} style={style}>
      <span className={styles.label}>{TYPE_LABELS[card.type]}</span>
      <span className={styles.title}>{card.title}</span>
      {card.done && <Star className={styles.star} size={18} fill="currentColor" aria-label="Zrobione" />}
    </div>
  )
}

export default BoardCard
