import { useState, type FormEvent } from 'react'
import styles from './TextField.module.css'

type TextFieldProps = {
  placeholder: string
  actionLabel: string
  onSubmit: (text: string) => void
}

function TextField({ placeholder, actionLabel, onSubmit }: TextFieldProps) {
  const [text, setText] = useState('')

  // Formularz sam obsługuje Enter, więc nie trzeba osobno łapać klawisza
  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = text.trim()
    if (trimmed === '') {
      return
    }
    onSubmit(trimmed)
    setText('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        value={text}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(event) => setText(event.target.value)}
      />
      <button className={styles.action} type="submit">
        {actionLabel}
      </button>
    </form>
  )
}

export default TextField
