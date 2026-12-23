import { useState, type DragEvent } from 'react'
import NewFolder from './NewFolder'
import styles from './FolderFilter.module.css'

type FolderFilterProps = {
  folders: string[]
  active: string | null
  // Napis dla opcji „bez wybranego folderu”, np. „Wszystkie” albo „Bez folderu”
  noneLabel: string
  onChange: (folder: string | null) => void
  // Opcjonalne: podane tylko tam, gdzie można upuszczać pomysły i tworzyć foldery
  onDropIdea?: (ideaId: number, folder: string) => void
  onAddFolder?: (name: string) => void
}

function FolderFilter({ folders, active, noneLabel, onChange, onDropIdea, onAddFolder }: FolderFilterProps) {
  // Folder, nad którym właśnie trzymamy przeciągany pomysł
  const [dropTarget, setDropTarget] = useState<string | null>(null)

  function handleDragOver(event: DragEvent, folder: string) {
    if (!onDropIdea) return
    // Bez preventDefault przeglądarka nie pozwoli tu niczego upuścić
    event.preventDefault()
    setDropTarget(folder)
  }

  function handleDrop(event: DragEvent, folder: string) {
    if (!onDropIdea) return
    event.preventDefault()
    setDropTarget(null)
    const ideaId = Number(event.dataTransfer.getData('text/plain'))
    onDropIdea(ideaId, folder)
  }

  function folderClass(folder: string | null) {
    let className = active === folder ? styles.active : styles.folder
    if (folder !== null && folder === dropTarget) className += ` ${styles.dropTarget}`
    return className
  }

  return (
    <div className={styles.folders}>
      <button type="button" className={folderClass(null)} onClick={() => onChange(null)}>
        {noneLabel}
      </button>
      {folders.map((folder) => (
        <button
          key={folder}
          type="button"
          className={folderClass(folder)}
          onClick={() => onChange(folder)}
          onDragOver={(event) => handleDragOver(event, folder)}
          onDragLeave={() => setDropTarget(null)}
          onDrop={(event) => handleDrop(event, folder)}
        >
          {folder}
        </button>
      ))}
      {onAddFolder && <NewFolder onAdd={onAddFolder} />}
    </div>
  )
}

export default FolderFilter
