import { describe, expect, it } from 'vitest'
import type { Show } from '~/data/shows'
import { formatShowDate, isoDate, splitShows } from '~/utils/shows'

const show = (id: string, date: string) => ({ id, title: id, date, venue: 'Somewhere', line: '', divisions: [], kind: 'main' }) as Show

describe('splitShows', () => {
  const shows = [show('old', '2024-04-19'), show('next', '2027-02-14'), show('today', '2026-12-25'), show('later', '2027-04'), show('last', '2026-11-05')]

  it('puts the next show first and the latest past show first', () => {
    const { upcoming, past } = splitShows(shows, '2026-12-25')
    expect(upcoming.map(s => s.id)).toEqual(['today', 'next', 'later'])
    expect(past.map(s => s.id)).toEqual(['last', 'old'])
  })

  it('keeps a show of a whole month upcoming until the month is over', () => {
    expect(splitShows([show('a', '2027-04')], '2027-04-30').upcoming).toHaveLength(1)
    expect(splitShows([show('a', '2027-04')], '2027-05-01').upcoming).toHaveLength(0)
  })
})

describe('dates', () => {
  it('are written out', () => {
    expect(formatShowDate('2026-05-03')).toBe('May 3, 2026')
    expect(formatShowDate('2024-05')).toBe('May 2024')
  })

  it('do not depend on the time zone of the visitor', () => {
    expect(formatShowDate('2026-01-01')).toBe('January 1, 2026')
    expect(formatShowDate('2026-12-31')).toBe('December 31, 2026')
  })

  it('carry the time in Illinois for search engines, in winter and in summer', () => {
    expect(isoDate(show('a', '2026-05-03'))).toBe('2026-05-03')
    expect(isoDate({ ...show('a', '2026-05-03'), start: '19:00' })).toBe('2026-05-03T19:00-05:00')
    expect(isoDate({ ...show('a', '2025-11-08'), start: '19:00' })).toBe('2025-11-08T19:00-06:00')
    expect(isoDate({ ...show('a', '2026-03-28'), start: '19:00' })).toBe('2026-03-28T19:00-05:00')
  })
})
