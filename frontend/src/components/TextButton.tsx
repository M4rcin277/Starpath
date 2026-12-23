import type { ReactNode } from 'react'
import styles from './TextButton.module.css'

type TextButtonProps = {
  children: ReactNode
  accent?: boolean
  onClick?: () => void
}

// Przycisk wyglądający jak podkreślony link. accent = bursztynowy
function TextButton({ children, accent = false, onClick }: TextButtonProps) {
  const className = accent ? `${styles.button} ${styles.accent}` : styles.button

  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  )
}

export default TextButton
