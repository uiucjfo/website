import type { Show } from '~/data/shows'

/** A show without a day counts until its month is over. */
const lastDay = (show: Show) => (show.date.length === 7 ? `${show.date}-31` : show.date)

/** `today` is a date like 2026-12-25. A show is upcoming until its day has passed. */
export function splitShows(shows: readonly Show[], today: string) {
  const upcoming = shows.filter(show => lastDay(show) >= today).sort((a, b) => lastDay(a).localeCompare(lastDay(b)))
  const past = shows.filter(show => lastDay(show) < today).sort((a, b) => lastDay(b).localeCompare(lastDay(a)))
  return { upcoming, past }
}

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** 2026-05-03 becomes May 3, 2026, and 2026-05 becomes May 2026. */
export function formatShowDate(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  return day ? `${months[month! - 1]} ${day}, ${year}` : `${months[month! - 1]} ${year}`
}

/** Start of a show as search engines want it, with the offset of Illinois on that day. */
export function isoDate(show: Pick<Show, 'date' | 'start'>) {
  if (!show.start || show.date.length === 7) return show.date
  const offset = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', timeZoneName: 'longOffset' })
    .formatToParts(new Date(`${show.date}T${show.start}:00Z`))
    .find(part => part.type === 'timeZoneName')!.value.replace('GMT', '')
  return `${show.date}T${show.start}${offset}`
}
