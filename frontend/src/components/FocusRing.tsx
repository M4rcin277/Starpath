import type { ReactNode } from 'react'
import styles from './FocusRing.module.css'

type FocusRingProps = {
  // Ile pierścienia jest wypełnione: od 0 do 1
  progress: number
  color: string
  children: ReactNode
}

const SIZE = 420
const STROKE = 5
const RADIUS = (SIZE - STROKE) / 2
// Obwód koła: 2 × π × promień
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function FocusRing({ progress, color, children }: FocusRingProps) {
  return (
    <div className={styles.ring}>
      <svg className={styles.svg} viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <circle className={styles.track} cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} strokeWidth={STROKE} />
        {/* Linia przerywana o długości całego obwodu: przesunięcie decyduje, ile jej widać */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          strokeWidth={STROKE}
          stroke={color}
          fill="none"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>
      <div className={styles.content}>{children}</div>
    </div>
  )
}

export default FocusRing
