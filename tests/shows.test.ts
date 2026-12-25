import { describe, expect, it } from 'vitest'
import { shows } from '~/data/shows'
import { formatDate, isoDate, latestFirst } from '~/utils/shows'

describe('latestFirst', () => {
  it('sorts by day and leaves the list alone', () => {
    const before = shows.map(show => show.id)
    const sorted = latestFirst(shows)
    expect(sorted.map(show => show.date)).toEqual(shows.map(show => show.date).sort().reverse())
    expect(shows.map(show => show.id)).toEqual(before)
  })
})

describe('formatDate', () => {
  it('writes the day in both languages', () => {
    expect(formatDate('2026-05-03', 'en')).toBe('May 3, 2026')
    expect(formatDate('2026-05-03', 'zh')).toBe('2026年5月3日')
  })

  it('leaves out a day that is not known', () => {
    expect(formatDate('2024-05', 'en')).toBe('May 2024')
    expect(formatDate('2024-05', 'zh')).toBe('2024年5月')
  })
})

describe('isoDate', () => {
  it('knows summer and winter time in Illinois', () => {
    expect(isoDate({ date: '2026-05-03', start: '19:00' })).toBe('2026-05-03T19:00-05:00')
    expect(isoDate({ date: '2025-11-08', start: '19:00' })).toBe('2025-11-08T19:00-06:00')
  })

  it('is only as exact as the show', () => {
    expect(isoDate({ date: '2023-03-04' })).toBe('2023-03-04')
    expect(isoDate({ date: '2024-05', start: '19:00' })).toBe('2024-05')
    expect(isoDate({ date: '2024-05', when: { en: 'Spring 2024', zh: '2024 年春' } })).toBe('2024')
  })
})
