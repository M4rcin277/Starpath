import styles from './ProgressLine.module.css'

type ProgressLineProps = {
  done: number
  total: number
  color: string
}

// Cienka linia postępu celu, wypełniona w kolorze celu
function ProgressLine({ done, total, color }: ProgressLineProps) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <div className={styles.track}>
      <div className={styles.fill} style={{ width: `${percent}%`, backgroundColor: color }} />
    </div>
  )
}

export default ProgressLine
