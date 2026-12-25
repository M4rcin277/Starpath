// Przykładowe dane do budowy wyglądu. Znikną, gdy ekrany dostaną dane z API.

export type SampleTask = {
  id: number
  time: string
  title: string
  minutes: number
  done: boolean
  isBreak?: boolean
}

export type SampleStep = {
  id: number
  title: string
  done: boolean
}

export type SampleGoal = {
  id: number
  title: string
  done: number
  total: number
  color: string
  note: string
  deadline: string | null
  nextStep: string | null
  status: 'active' | 'done' | 'archived'
}

export const greeting = 'Dzień dobry, Kuba. Dwa zadania za Tobą, jeszcze trzy.'
export const streakText = '12 dni z rzędu, 40 zadań od początku'

export const todayTasks: SampleTask[] = [
  { id: 1, time: '8:30', title: 'Routing', minutes: 20, done: true },
  { id: 2, time: '9:00', title: 'Modele Pydantic', minutes: 30, done: true },
  { id: 3, time: '9:40', title: 'Testy w pytest', minutes: 45, done: false },
  { id: 4, time: '11:00', title: 'Słówka: podróże', minutes: 15, done: false },
  { id: 5, time: '12:00', title: 'Obiad', minutes: 60, done: false, isBreak: true },
  { id: 6, time: '17:00', title: 'Logowanie z JWT', minutes: 60, done: false },
]

export const currentTask = {
  id: 3,
  title: 'Testy w pytest',
  goal: 'Nauka FastAPI',
  until: '10:25',
  timeLeft: '20:00',
  // Ile procent czasu zadania już minęło
  elapsedPercent: 55,
  steps: [
    { id: 1, title: 'Fixture z bazą testową', done: true },
    { id: 2, title: 'Test tworzenia celu', done: true },
    { id: 3, title: 'Test limitu 3 celów', done: false },
    { id: 4, title: 'Test błędu 404', done: false },
  ] as SampleStep[],
}

export const sampleGoals: SampleGoal[] = [
  { id: 1, title: 'Nauka FastAPI', done: 7, total: 12, color: '#8FB39A', note: 'Zdążysz 2 tygodnie przed terminem.', deadline: '1 marca', nextStep: 'Testy w pytest', status: 'active' },
  { id: 2, title: 'Angielski B2', done: 3, total: 12, color: '#D08C8C', note: '15 minut dziennie i będziesz na czas.', deadline: '15 czerwca', nextStep: 'Słówka: podróże', status: 'active' },
  { id: 3, title: 'Kurs SQL', done: 10, total: 10, color: '#8CA8D0', note: 'Skończony 2 tygodnie przed terminem.', deadline: '30 listopada', nextStep: null, status: 'done' },
  { id: 4, title: 'Codzienne bieganie', done: 4, total: 15, color: '#C8B48A', note: 'Odłożony na wiosnę.', deadline: null, nextStep: null, status: 'archived' },
]

export const activeGoals = sampleGoals.filter((goal) => goal.status === 'active')

export type SampleIdea = {
  id: number
  title: string
  note: string
  folder: string | null
  ageDays: number
  priority: number | null
  postponed: boolean
}

export const ideaFolders = ['Nauka', 'Projekty', 'Hobby', 'Życie']

export const sampleIdeas: SampleIdea[] = [
  { id: 1, title: 'Nagrywać filmy o programowaniu', note: 'Krótkie filmy o tym, czego się uczę. Może po każdym kroku z FastAPI?', folder: 'Projekty', ageDays: 3, priority: 4, postponed: false },
  { id: 2, title: 'Bot na Discorda dla grupy', note: 'Przypomina o spotkaniach i zbiera linki z czatu.', folder: 'Projekty', ageDays: 2, priority: 2, postponed: false },
  { id: 3, title: 'Blog o nauce FastAPI', note: 'Jeden wpis po każdym ukończonym etapie.', folder: 'Nauka', ageDays: 6, priority: 5, postponed: false },
  { id: 4, title: 'Aplikacja do przepisów', note: 'Wpisujesz, co masz w lodówce, dostajesz przepis.', folder: 'Projekty', ageDays: 1, priority: null, postponed: false },
  { id: 5, title: 'Wyjazd w Tatry zimą', note: 'Sprawdzić schroniska i terminy na luty.', folder: 'Życie', ageDays: 12, priority: 3, postponed: false },
  { id: 6, title: 'Nauczyć się gitary', note: 'Czeka od października. Wracasz do niej czy odpuszczasz?', folder: 'Hobby', ageDays: 40, priority: 1, postponed: false },
  { id: 7, title: 'Kurs fotografii', note: 'Odłożony na wiosnę.', folder: 'Hobby', ageDays: 55, priority: null, postponed: true },
]

export type SampleWeekTask = {
  id: number
  title: string
  minutes: number
  color: string
  // 0 = ten tydzień, 1 = następny, -1 = poprzedni
  weekOffset: number
  // 0 = poniedziałek … 6 = niedziela
  weekday: number
}

const FASTAPI = '#8FB39A'
const ENGLISH = '#D08C8C'

export const weekTasks: SampleWeekTask[] = [
  { id: 1, title: 'Routing', minutes: 20, color: FASTAPI, weekOffset: 0, weekday: 0 },
  { id: 2, title: 'Modele Pydantic', minutes: 30, color: FASTAPI, weekOffset: 0, weekday: 1 },
  { id: 3, title: 'Słówka: podróże', minutes: 15, color: ENGLISH, weekOffset: 0, weekday: 1 },
  { id: 4, title: 'Testy w pytest', minutes: 45, color: FASTAPI, weekOffset: 0, weekday: 3 },
  { id: 5, title: 'Logowanie z JWT', minutes: 60, color: FASTAPI, weekOffset: 0, weekday: 4 },
  { id: 6, title: 'Migracje w Alembic', minutes: 40, color: FASTAPI, weekOffset: 1, weekday: 0 },
  { id: 7, title: 'Słówka: praca', minutes: 15, color: ENGLISH, weekOffset: 1, weekday: 0 },
  { id: 8, title: 'Docker Compose', minutes: 50, color: FASTAPI, weekOffset: 1, weekday: 1 },
  { id: 9, title: 'Podcast w drodze', minutes: 20, color: ENGLISH, weekOffset: 1, weekday: 1 },
  { id: 10, title: 'Testy logowania', minutes: 60, color: FASTAPI, weekOffset: 1, weekday: 2 },
  { id: 11, title: 'Obsługa błędów', minutes: 45, color: FASTAPI, weekOffset: 1, weekday: 4 },
]

export const unplannedTasks: SampleWeekTask[] = [
  { id: 20, title: 'README projektu', minutes: 30, color: FASTAPI, weekOffset: 0, weekday: 0 },
  { id: 21, title: 'Rozmowa po angielsku', minutes: 45, color: ENGLISH, weekOffset: 0, weekday: 0 },
  { id: 22, title: 'Konto na hostingu', minutes: 20, color: FASTAPI, weekOffset: 0, weekday: 0 },
]

export type BoardCardType = 'goal' | 'step' | 'idea' | 'note'

export type SampleBoardCard = {
  id: number
  type: BoardCardType
  title: string
  // Pozycja lewego górnego rogu kartki na tablicy, w pikselach
  x: number
  y: number
  // Tylko cel ma swój kolor
  color?: string
  // Zrobiony krok dostaje gwiazdkę
  done?: boolean
}

export type SampleBoardLink = {
  id: number
  from: number
  to: number
}

export const boardCards: SampleBoardCard[] = [
  { id: 1, type: 'goal', title: 'Nauka FastAPI', x: 440, y: 250, color: FASTAPI },
  { id: 2, type: 'step', title: 'Modele Pydantic', x: 150, y: 50, done: true },
  { id: 3, type: 'step', title: 'Testy w pytest', x: 150, y: 250 },
  { id: 4, type: 'step', title: 'Logowanie z JWT', x: 750, y: 90 },
  { id: 5, type: 'step', title: 'Docker Compose', x: 800, y: 400 },
  { id: 6, type: 'idea', title: 'Blog o nauce FastAPI', x: 535, y: 440 },
  { id: 7, type: 'note', title: 'Zapytać na Discordzie, jak testować JWT', x: 935, y: 230 },
  { id: 8, type: 'goal', title: 'Angielski B2', x: 50, y: 480, color: ENGLISH },
  { id: 9, type: 'step', title: 'Słówka: jedzenie', x: 340, y: 520, done: true },
]

export const boardLinks: SampleBoardLink[] = [
  { id: 1, from: 1, to: 2 },
  { id: 2, from: 1, to: 3 },
  { id: 3, from: 1, to: 4 },
  { id: 4, from: 1, to: 5 },
  { id: 5, from: 1, to: 6 },
  { id: 6, from: 4, to: 7 },
  { id: 7, from: 8, to: 9 },
]

// Gwiazdozbiór celu: duża gwiazda to cel, małe wokół niej to jego zrobione kroki
export type SampleConstellation = {
  goalId: number
  // Środek gwiazdozbioru na niebie w procentach: x od lewej, y od góry
  x: number
  y: number
  // Ile kroków zrobiono dziś. Te gwiazdki są bursztynowe
  todaySteps: number
}

export const skyConstellations: SampleConstellation[] = [
  { goalId: 3, x: 14, y: 42, todaySteps: 0 },
  { goalId: 1, x: 50, y: 40, todaySteps: 2 },
  { goalId: 2, x: 84, y: 45, todaySteps: 0 },
]

export type SkyPeriod = {
  id: string
  label: string
  // Ile godzin pracy w tym okresie i jak to opisać, np. „w tym tygodniu”
  hours: number
  since: string
}

export const skyPeriods: SkyPeriod[] = [
  { id: 'week', label: 'Ten tydzień', hours: 9, since: 'w tym tygodniu' },
  { id: 'month', label: 'Grudzień', hours: 21, since: 'w grudniu' },
  { id: 'all', label: 'Od początku', hours: 43, since: 'od 1 listopada' },
]

// Seria dni z rzędu i najdłuższa seria w historii
export const skyStreak = { current: 12, record: 21 }
// Kiedy w obecnym tempie padnie następny kamień milowy
export const skyMilestoneDate = '14 stycznia'
// O ile procent średnio myliło się szacowanie czasu zadań
export const skyEstimateError = { monthAgo: 30, now: 18 }

// Godziny pracy w kolejnych tygodniach. Ostatni to bieżący
export const skyWeeklyHours = [
  { label: '9 lis', hours: 7 },
  { label: '16 lis', hours: 8.5 },
  { label: '23 lis', hours: 8 },
  { label: '30 lis', hours: 9.5 },
  { label: 'ten', hours: 9.7 },
]

// Ile kroków zrobiono o danej godzinie dnia (od 8:00 do 21:00)
export const skyHourActivity = [
  { hour: 8, steps: 6 },
  { hour: 9, steps: 7 },
  { hour: 10, steps: 6.5 },
  { hour: 11, steps: 3 },
  { hour: 12, steps: 1 },
  { hour: 13, steps: 1.3 },
  { hour: 14, steps: 1.7 },
  { hour: 15, steps: 1.5 },
  { hour: 16, steps: 1.1 },
  { hour: 17, steps: 2.1 },
  { hour: 18, steps: 1.9 },
  { hour: 19, steps: 1.5 },
  { hour: 20, steps: 0.9 },
  { hour: 21, steps: 0.5 },
]
