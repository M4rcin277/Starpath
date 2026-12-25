export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Np. „Sobota, 5 grudnia”
export function formatToday(): string {
  const text = new Date().toLocaleDateString('pl-PL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// Np. 45 → „45 min”, 60 → „1 h”, 90 → „1 h 30”
export function formatMinutes(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0 ? `${hours} h` : `${hours} h ${rest}`
}

// Siedem dni tygodnia od poniedziałku. offset 0 = tydzień z dniem today, 1 = następny, -1 = poprzedni
export function getWeekDays(today: Date, offset: number): Date[] {
  const monday = new Date(today)
  // getDay() daje 0 dla niedzieli, a my liczymy od poniedziałku
  const daysSinceMonday = (monday.getDay() + 6) % 7
  monday.setDate(monday.getDate() - daysSinceMonday + offset * 7)

  const days: Date[] = []
  for (let i = 0; i < 7; i++) {
    const day = new Date(monday)
    day.setDate(monday.getDate() + i)
    days.push(day)
  }
  return days
}

// Np. 28 stycznia → „28.01”, 3 lutego → „03.02”
function formatShortDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${day}.${month}`
}

// Zawsze ten sam kształt, np. „28.01 – 03.02”
export function formatWeekRange(days: Date[]): string {
  return `${formatShortDate(days[0])} – ${formatShortDate(days[days.length - 1])}`
}

// Polska odmiana: forms to formy dla 1, 2–4 i 5+, np. ['cel', 'cele', 'celów']
export function plural(count: number, forms: [string, string, string]): string {
  if (count === 1) return `1 ${forms[0]}`
  const lastDigit = count % 10
  const isTeen = count % 100 >= 12 && count % 100 <= 14
  if (lastDigit >= 2 && lastDigit <= 4 && !isTeen) return `${count} ${forms[1]}`
  return `${count} ${forms[2]}`
}

// Np. 9.5 → „9,5 h”
export function formatHours(hours: number): string {
  return `${String(hours).replace('.', ',')} h`
}
