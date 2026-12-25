import type { Show } from '~/data/shows'
import type { Language } from '~/utils/language'

/** The latest show first. */
export const latestFirst = (shows: readonly Show[]) => [...shows].sort((a, b) => b.date.localeCompare(a.date))

/** 2026-05-03 becomes May 3, 2026 or 2026年5月3日. 2026-05 becomes May 2026 or 2026年5月. */
export function formatDate(date: string, language: Language) {
  const [year, month, day] = date.split('-').map(Number) as [number, number, number?]
  return new Intl.DateTimeFormat(language === 'zh' ? 'zh-CN' : 'en-US', { year: 'numeric', month: 'long', day: day ? 'numeric' : undefined, timeZone: 'UTC' })
    .format(Date.UTC(year, month - 1, day ?? 1))
}

/** The date for machines. Only the year if more is not certain, and with the offset of Illinois if the start is known. */
export function isoDate(show: Pick<Show, 'date' | 'start' | 'when'>) {
  if (show.when) return show.date.slice(0, 4)
  if (!show.start || show.date.length === 7) return show.date
  const offset = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', timeZoneName: 'longOffset' })
    .formatToParts(new Date(`${show.date}T${show.start}:00Z`))
    .find(part => part.type === 'timeZoneName')!.value.replace('GMT', '')
  return `${show.date}T${show.start}${offset}`
}
