import styles from './Dot.module.css'

type DotProps = {
  done?: boolean
  color?: string
}

function Dot({ done = false, color = '#f2d9a6' }: DotProps) {
  // Zrobione: kropka wypełniona kolorem, niezrobione: puste kółko
  const style = done ? { backgroundColor: color, borderColor: color } : undefined

  return <span className={styles.dot} style={style} />
}

export default Dot
