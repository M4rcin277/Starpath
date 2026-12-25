import { Star } from 'lucide-react'
import { useState } from 'react'
import BarChart from '../components/BarChart'
import Constellation from '../components/Constellation'
import Section from '../components/Section'
import SkyStats from '../components/SkyStats'
import { formatHours, plural } from '../format'
import { sampleGoals, skyConstellations, skyHourActivity, skyPeriods, skyWeeklyHours } from '../sampleData'
import styles from './SkyPage.module.css'

function SkyPage() {
  // Na razie przykładowe dane. Liczenie z bazy dojdzie później (poziom 2 i 5).
  const [periodId, setPeriodId] = useState('all')
  const period = skyPeriods.find((p) => p.id === periodId) ?? skyPeriods[0]

  // Do każdego gwiazdozbioru dobieramy jego cel
  const constellations = skyConstellations.map((constellation) => ({
    ...constellation,
    goal: sampleGoals.find((goal) => goal.id === constellation.goalId),
  }))

  let doneGoals = 0
  let doneSteps = 0
  for (const { goal } of constellations) {
    if (!goal) continue
    if (goal.status === 'done') doneGoals++
    doneSteps += goal.done
  }

  // Dane do wykresów w kształcie, jakiego oczekuje BarChart
  const weeklyBars = skyWeeklyHours.map((week, index) => ({
    id: index,
    value: week.hours,
    top: formatHours(week.hours),
    bottom: week.label,
    highlight: index === skyWeeklyHours.length - 1,
  }))

  const hourBars = skyHourActivity.map((item) => ({
    id: item.hour,
    value: item.steps,
    // Podpisy tylko co kilka godzin, żeby się nie zlewały
    bottom: item.hour % 7 === 1 ? `${item.hour}:00` : undefined,
    highlight: item.hour >= 8 && item.hour <= 10,
  }))

  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <h1 className={styles.title}>Ukończyłeś {plural(doneGoals, ['cel', 'cele', 'celów'])}.</h1>
        <p className={styles.soft}>
          Po drodze zapaliłeś {plural(doneSteps, ['gwiazdę', 'gwiazdy', 'gwiazd'])}, każda to jeden zrobiony krok.
          Razem {plural(period.hours, ['godzina', 'godziny', 'godzin'])} {period.since}.
        </p>
      </div>

      <div className={styles.periods}>
        {skyPeriods.map((p) => (
          <button
            key={p.id}
            type="button"
            className={p.id === periodId ? `${styles.period} ${styles.active}` : styles.period}
            onClick={() => setPeriodId(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <SkyStats doneSteps={doneSteps} />

      <div className={styles.charts}>
        <Section title="Godziny w kolejnych tygodniach">
          <BarChart bars={weeklyBars} maxHeight={90} />
        </Section>

        <Section title="Najlepiej idzie Ci rano">
          <BarChart bars={hourBars} maxHeight={90} />
          <span className={styles.note}>Między 8 a 11 zapalasz 6 na 10 gwiazd. Trudne kroki planuj właśnie wtedy.</span>
        </Section>
      </div>

      {/* Niebo na końcu strony: gdy celów przybędzie, urośnie w dół */}
      <div className={styles.skyHeader}>
        <h2 className={styles.skyTitle}>Twoje gwiazdozbiory</h2>
        <div className={styles.legend}>
          <span className={styles.legendItem}>
            <Star size={16} fill="currentColor" strokeWidth={0} /> ukończony cel
          </span>
          <span className={styles.legendItem}>
            <Star size={16} strokeWidth={1.5} /> cel w trakcie
          </span>
          <span className={styles.legendItem}>
            <Star size={10} fill="currentColor" strokeWidth={0} /> zrobiony krok
          </span>
          <span className={`${styles.legendItem} ${styles.today}`}>
            <Star size={12} fill="currentColor" strokeWidth={0} /> dzisiejszy krok
          </span>
        </div>
      </div>

      <div className={styles.sky}>
        {constellations.map(
          ({ goal, goalId, x, y, todaySteps }) =>
            goal && <Constellation key={goalId} goal={goal} x={x} y={y} todaySteps={todaySteps} />,
        )}
      </div>
    </div>
  )
}

export default SkyPage
