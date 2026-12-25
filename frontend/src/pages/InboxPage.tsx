import { useState } from 'react'
import FolderFilter from '../components/FolderFilter'
import IdeaList from '../components/IdeaList'
import IdeaPanel from '../components/IdeaPanel'
import Section from '../components/Section'
import TextField from '../components/TextField'
import { ideaFolders, sampleIdeas, type SampleIdea } from '../sampleData'
import styles from './InboxPage.module.css'

// „1 pomysł czeka”, „3 pomysły czekają”, „7 pomysłów czeka”
function headline(count: number) {
  if (count === 0) return 'Czysta głowa. Wszystkie pomysły mają swoje miejsce.'
  if (count === 1) return '1 pomysł czeka na Twoją decyzję.'
  const lastDigit = count % 10
  const isTeen = count % 100 >= 12 && count % 100 <= 14
  if (lastDigit >= 2 && lastDigit <= 4 && !isTeen) return `${count} pomysły czekają na Twoją decyzję.`
  return `${count} pomysłów czeka na Twoją decyzję.`
}

// Najważniejsze na górze, bez priorytetu na końcu
function byPriority(a: SampleIdea, b: SampleIdea) {
  return (b.priority ?? 0) - (a.priority ?? 0)
}

function InboxPage() {
  // Na razie wszystko dzieje się tylko na ekranie. Zapis dojdzie z API pomysłów (krok 2.3).
  const [ideas, setIdeas] = useState(sampleIdeas)
  const [folders, setFolders] = useState(ideaFolders)
  const [activeFolder, setActiveFolder] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<number | null>(sampleIdeas[0].id)
  const [message, setMessage] = useState('')

  const waitingIdeas = ideas.filter((idea) => !idea.postponed)
  const visibleIdeas = waitingIdeas
    .filter((idea) => activeFolder === null || idea.folder === activeFolder)
    .sort(byPriority)
  const postponedIdeas = ideas.filter((idea) => idea.postponed)
  const selectedIdea = ideas.find((idea) => idea.id === selectedId)

  // Zmienia jedno pole w wybranym pomyśle, np. changeSelected({ priority: 3 })
  function changeSelected(changes: Partial<SampleIdea>) {
    setIdeas(ideas.map((idea) => (idea.id === selectedId ? { ...idea, ...changes } : idea)))
  }

  function addIdea(title: string) {
    const newIdea = { id: Date.now(), title, note: '', folder: activeFolder, ageDays: 0, priority: null, postponed: false }
    setIdeas([newIdea, ...ideas])
    setSelectedId(newIdea.id)
    setMessage('')
  }

  function addFolder(name: string) {
    if (!folders.includes(name)) {
      setFolders([...folders, name])
    }
    setActiveFolder(name)
  }

  // Pomysł upuszczony na folderze trafia do tego folderu
  function moveIdea(ideaId: number, folder: string) {
    setIdeas(ideas.map((idea) => (idea.id === ideaId ? { ...idea, folder } : idea)))
  }

  function selectIdea(id: number) {
    setSelectedId(id)
    setMessage('')
  }

  // „Zrób cel”, „Dodaj na dziś” i „Zgaś” zdejmują pomysł ze skrzynki
  function decide(text: string) {
    setIdeas(ideas.filter((idea) => idea.id !== selectedId))
    setSelectedId(null)
    setMessage(text)
  }

  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <h1>{headline(waitingIdeas.length)}</h1>
        <div className={styles.field}>
          <TextField placeholder="Złap kolejny, zanim ucieknie" actionLabel="Zapisz" onSubmit={addIdea} />
        </div>
        <FolderFilter
          folders={folders}
          active={activeFolder}
          noneLabel="Wszystkie"
          onChange={setActiveFolder}
          onDropIdea={moveIdea}
          onAddFolder={addFolder}
        />
      </div>

      <div className={styles.columns}>
        <div className={styles.lists}>
          <div>
            <IdeaList ideas={visibleIdeas} selectedId={selectedId} onSelect={selectIdea} />
            {visibleIdeas.length === 0 && <p className={styles.hint}>W tym folderze nic nie czeka.</p>}
            <p className={styles.hint}>Pomysły bez decyzji przez 30 dni przygasają, ale nie znikają.</p>
          </div>

          {postponedIdeas.length > 0 && (
            <Section title={`Odłożone (${postponedIdeas.length})`}>
              <IdeaList ideas={postponedIdeas} selectedId={selectedId} onSelect={selectIdea} />
            </Section>
          )}
        </div>

        <aside>
          {selectedIdea && (
            <IdeaPanel
              idea={selectedIdea}
              onPriority={(priority) => changeSelected({ priority })}
              onPostpone={() => changeSelected({ postponed: true })}
              onRestore={() => changeSelected({ postponed: false })}
              onDecision={decide}
            />
          )}
          {!selectedIdea && <p className={styles.message}>{message || 'Wybierz pomysł z listy.'}</p>}
        </aside>
      </div>
    </div>
  )
}

export default InboxPage
