import BoardCard from '../components/BoardCard'
import BoardLinks from '../components/BoardLinks'
import { boardCards, boardLinks } from '../sampleData'
import styles from './BoardPage.module.css'

function BoardPage() {
  // Na razie przykładowe kartki na stałych miejscach. Klikanie i przeciąganie dojdą w kolejnych krokach.
  return (
    <div className={styles.page}>
      <h1>Połącz kropki.</h1>

      <div className={styles.scroll}>
        <div className={styles.board}>
          <BoardLinks cards={boardCards} links={boardLinks} />
          {boardCards.map((card) => (
            <BoardCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default BoardPage
