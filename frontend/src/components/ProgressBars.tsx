import styles from './ProgressBars.module.css'

type ProgressBarsProps = {
  done: number
  total: number
  color?: string
}

function ProgressBars({ done, total, color = '#e8a54b' }: ProgressBarsProps) {
  const bars = []
  for (let i = 0; i < total; i++) {
    // Pierwsze kreski (tyle, ile zrobionych) dostają kolor, reszta zostaje szara
    const style = i < done ? { backgroundColor: color } : undefined
    bars.push(<span key={i} className={styles.bar} style={style} />)
  }

  return <div className={styles.bars}>{bars}</div>
}

export default ProgressBars
