// Bar hours, in New York time. Minutes from midnight; a close time past 1440
// means the bar closes after midnight and that late stretch belongs to the
// day it opened (Friday "3pm – 4am" covers early Saturday morning).
// Index 0 = Sunday.
const BAR_HOURS: ReadonlyArray<readonly [open: number, close: number]> = [
  [12 * 60, 26 * 60], // Sun 12pm – 2am
  [15 * 60, 26 * 60], // Mon 3pm – 2am
  [15 * 60, 26 * 60], // Tue
  [15 * 60, 26 * 60], // Wed
  [15 * 60, 26 * 60], // Thu
  [15 * 60, 28 * 60], // Fri 3pm – 4am
  [12 * 60, 28 * 60], // Sat 12pm – 4am
]

const DAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

/** Day of week and minutes past midnight in New York for the given instant. */
export function newYorkNow(now: Date = new Date()): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  const day = DAY_INDEX[get('weekday')] ?? 0
  const minutes = (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10)
  return { day, minutes }
}

/** 900 -> "3pm", 720 -> "noon", 1560 -> "2am", 645 -> "10:45am" */
export function formatClock(totalMinutes: number): string {
  const m = ((totalMinutes % 1440) + 1440) % 1440
  const h24 = Math.floor(m / 60)
  const min = m % 60
  if (h24 === 12 && min === 0) return 'noon'
  if (h24 === 0 && min === 0) return 'midnight'
  const suffix = h24 < 12 ? 'am' : 'pm'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return min === 0 ? `${h12}${suffix}` : `${h12}:${String(min).padStart(2, '0')}${suffix}`
}

export interface BarStatus {
  open: boolean
  label: string
}

export function barStatus(now: Date = new Date()): BarStatus {
  const { day, minutes } = newYorkNow(now)
  const [openToday, closeToday] = BAR_HOURS[day]
  const yesterday = (day + 6) % 7
  const closeYesterday = BAR_HOURS[yesterday][1] - 1440 // spill-over into today

  if (closeYesterday > 0 && minutes < closeYesterday) {
    return { open: true, label: `Open now · till ${formatClock(closeYesterday)}` }
  }
  if (minutes >= openToday && minutes < closeToday) {
    return { open: true, label: `Open now · till ${formatClock(closeToday)}` }
  }
  if (minutes < openToday) {
    return { open: false, label: `Opens ${formatClock(openToday)}` }
  }
  const tomorrow = (day + 1) % 7
  return { open: false, label: `Opens ${formatClock(BAR_HOURS[tomorrow][0])} tomorrow` }
}
