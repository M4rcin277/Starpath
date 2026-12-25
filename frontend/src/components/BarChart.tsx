import styles from './BarChart.module.css'

export type Bar = {
  id: number
  value: number
  // Podpis nad słupkiem (np. „7 h”) i pod nim (np. „9 lis”). Oba opcjonalne
  top?: string
  bottom?: string
  highlight: boolean
}

type BarChartProps = {
  bars: Bar[]
  // Wysokość najwyższego słupka w pikselach
  maxHeight: number
}

function BarChart({ bars, maxHeight }: BarChartProps) {
  // Najwyższy słupek ma pełną wysokość, reszta proporcjonalnie mniej
  const maxValue = Math.max(...bars.map((bar) => bar.value))

  return (
    <div className={styles.chart}>
      {bars.map((bar) => (
        <div key={bar.id} className={styles.column}>
          {bar.top && <span className={styles.label}>{bar.top}</span>}
          <div
            className={bar.highlight ? `${styles.bar} ${styles.highlight}` : styles.bar}
            style={{ height: (bar.value / maxValue) * maxHeight }}
          />
          {/* Pusty podpis też zajmuje miejsce, żeby słupki stały na jednej linii */}
          <span className={styles.label}>{bar.bottom ?? ''}</span>
        </div>
      ))}
    </div>
  )
}

export default BarChart
