import { useState } from 'react'
import Section from './Section'
import TextField from './TextField'
import styles from './QuickIdea.module.css'

function QuickIdea() {
  // Na razie pomysły zostają tylko na ekranie. Zapis do skrzynki dojdzie z API pomysłów.
  const [ideas, setIdeas] = useState<string[]>([])

  return (
    <Section>
      <h2 className={styles.title}>Coś wpadło do głowy?</h2>
      <TextField
        placeholder="Zapisz, zanim ucieknie"
        actionLabel="Zapisz"
        onSubmit={(idea) => setIdeas([idea, ...ideas])}
      />
      {ideas.map((idea) => (
        <span key={idea} className={styles.idea}>
          {idea} <span className={styles.muted}>czeka w skrzynce</span>
        </span>
      ))}
    </Section>
  )
}

export default QuickIdea
