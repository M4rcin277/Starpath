import { useState } from 'react'
import TextField from './TextField'
import styles from './NewFolder.module.css'

type NewFolderProps = {
  onAdd: (name: string) => void
}

// Najpierw sam napis „+ Nowy folder”, po kliknięciu pole na nazwę
function NewFolder({ onAdd }: NewFolderProps) {
  const [open, setOpen] = useState(false)

  if (!open) {
    return (
      <button type="button" className={styles.add} onClick={() => setOpen(true)}>
        + Nowy folder
      </button>
    )
  }

  return (
    <div className={styles.field}>
      <TextField
        placeholder="Nazwa folderu"
        actionLabel="Utwórz"
        onSubmit={(name) => {
          onAdd(name)
          setOpen(false)
        }}
      />
    </div>
  )
}

export default NewFolder
