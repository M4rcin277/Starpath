import type { SampleBoardCard, SampleBoardLink } from '../sampleData'
import { CARD_HEIGHT, CARD_WIDTH } from './BoardCard'
import styles from './BoardLinks.module.css'

type BoardLinksProps = {
  cards: SampleBoardCard[]
  links: SampleBoardLink[]
}

// Nitki to linie SVG od środka jednej kartki do środka drugiej. Kartki leżą nad nimi i zasłaniają końce
function BoardLinks({ cards, links }: BoardLinksProps) {
  return (
    <svg className={styles.links}>
      {links.map((link) => {
        const from = cards.find((card) => card.id === link.from)
        const to = cards.find((card) => card.id === link.to)
        if (!from || !to) return null

        // Nitka przy celu ma jego kolor, inne są jasne
        const color = from.color ?? to.color ?? 'rgba(237, 230, 216, 0.35)'

        return (
          <line
            key={link.id}
            x1={from.x + CARD_WIDTH / 2}
            y1={from.y + CARD_HEIGHT / 2}
            x2={to.x + CARD_WIDTH / 2}
            y2={to.y + CARD_HEIGHT / 2}
            stroke={color}
            strokeWidth={1}
          />
        )
      })}
    </svg>
  )
}

export default BoardLinks
