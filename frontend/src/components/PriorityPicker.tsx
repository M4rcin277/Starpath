import styles from './PriorityPicker.module.css'

type PriorityPickerProps = {
  value: number | null
  onChange: (priority: number) => void
}

const LEVELS = [1, 2, 3, 4, 5]

// Pięć klikalnych kresek: kliknięcie trzeciej ustawia priorytet 3
function PriorityPicker({ value, onChange }: PriorityPickerProps) {
  return (
    <div className={styles.picker}>
      {LEVELS.map((level) => (
        <button
          key={level}
          type="button"
          aria-label={`Priorytet ${level} z 5`}
          className={value !== null && level <= value ? `${styles.bar} ${styles.on}` : styles.bar}
          onClick={() => onChange(level)}
        />
      ))}
    </div>
  )
}

export default PriorityPicker
