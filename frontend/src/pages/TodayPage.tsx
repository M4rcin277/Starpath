import GoalsOverview from '../components/GoalsOverview'
import NowTask from '../components/NowTask'
import ProgressBars from '../components/ProgressBars'
import QuickIdea from '../components/QuickIdea'
import TodayList from '../components/TodayList'
import { activeGoals, currentTask, greeting, streakText, todayTasks } from '../sampleData'
import styles from './TodayPage.module.css'

function TodayPage() {
  // Przerwy nie liczą się do postępu dnia
  const tasks = todayTasks.filter((task) => !task.isBreak)
  const doneCount = tasks.filter((task) => task.done).length

  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <h1>{greeting}</h1>
        <ProgressBars done={doneCount} total={tasks.length} />
        <div className={styles.introRow}>
          <span>
            Ukończone dziś: {doneCount} z {tasks.length}
          </span>
          <span className={styles.muted}>{streakText}</span>
        </div>
      </div>

      <div className={styles.columns}>
        <NowTask {...currentTask} />
        {/* Tu stanie tarcza dnia (poziom 3) */}
        <div className={styles.dial} />
        <div className={styles.side}>
          <QuickIdea />
          <TodayList tasks={todayTasks} currentId={currentTask.id} />
        </div>
      </div>

      <GoalsOverview initialGoals={activeGoals} />
    </div>
  )
}

export default TodayPage
