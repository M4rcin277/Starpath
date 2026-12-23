import Dot from '../components/Dot'
import ProgressBars from '../components/ProgressBars'
import Section from '../components/Section'
import styles from './TodayPage.module.css'

function TodayPage() {
  return (
    <div className={styles.page}>
      <h1>Dziś</h1>
      <ProgressBars done={2} total={5} />

      <div className={styles.today}>
        <Section title="Na dziś">
          <p>
            <Dot done /> Routing
          </p>
          <p>
            <Dot /> Testy w pytest
          </p>
        </Section>
      </div>
    </div>
  )
}

export default TodayPage
