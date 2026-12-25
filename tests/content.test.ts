import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { bands, divisions } from '~/data/divisions'
import { questions } from '~/data/faq'
import { journey } from '~/data/journey'
import { media } from '~/data/media'
import { press } from '~/data/press'
import { shows } from '~/data/shows'
import { joinLink, profiles, site } from '~/data/site'

const root = join(__dirname, '..')
const slugs = divisions.map(division => division.slug)

/** Every text file of the site. */
function sources(folder = join(root, 'app')): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? sources(join(folder, entry.name)) : /\.(vue|ts|md|css)$/.test(entry.name) ? [join(folder, entry.name)] : [])
}
const everything = sources().map(path => readFileSync(path, 'utf8')).join('\n')

describe('divisions', () => {
  it('are the four of JFO, with their own names', () => {
    expect(divisions.map(({ name, chinese }) => `${name} ${chinese}`)).toEqual([
      'Symphonic Division 交响乐团', 'Modern Chinese Orchestra 民乐', 'Choir 合唱团', 'Live Bands 流行乐团',
    ])
  })

  it('have everything their page needs', () => {
    for (const division of divisions) {
      for (const id of [division.wide, division.close]) expect(media[id]?.depth, id).toBe(true)
      for (const id of division.gallery) expect(media[id], id).toBeDefined()
      expect(new Set(division.gallery).size).toBe(division.gallery.length)
      expect(division.gallery.length).toBeGreaterThanOrEqual(6)
      expect(division.pieces.length).toBeGreaterThanOrEqual(6)
    }
  })

  it('list no band twice', () => {
    expect(new Set(bands.map(band => band.name)).size).toBe(bands.length)
  })
})

describe('shows', () => {
  it('have their own address, a real date and known divisions', () => {
    expect(new Set(shows.map(show => show.id)).size).toBe(shows.length)
    for (const show of shows) {
      expect(show.id).toMatch(/^[a-z0-9-]+$/)
      expect(show.date).toMatch(/^20\d\d-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/)
      if (show.start) expect(show.start).toMatch(/^[0-2]\d:[0-5]\d$/)
      expect(show.venue).not.toBe('')
      for (const slug of show.divisions) expect(slugs).toContain(slug)
    }
  })

  it('only use pictures that exist', () => {
    for (const show of shows) for (const id of [show.poster, ...(show.photos ?? [])]) if (id) expect(media[id], id).toBeDefined()
  })

  it('say something about every main show', () => {
    for (const show of shows.filter(show => show.kind === 'main')) expect(show.line.length, show.id).toBeGreaterThan(20)
  })
})

describe('the way to the stage', () => {
  it('only uses scenes with a relief', () => {
    for (const cue of Object.values(journey)) if ('photo' in cue) expect(media[cue.photo]?.depth, cue.id).toBe(true)
  })
})

describe('the rules of JFO', () => {
  it('has the right mail address and tells members how they pay', () => {
    expect(site.email).toBe('hello@jfouiuc.com')
    expect(joinLink()).toMatch(/^(mailto:hello@jfouiuc\.com\?subject=|https:\/\/)/)
    expect(questions.map(question => question.answer).join(' ')).toContain('Once you join, watch your email for a message about membership payment.')
  })

  it('has nothing left of the old site', () => {
    expect(everything).not.toMatch(/stripe/i)
    expect(everything).not.toMatch(/charitable/i)
    expect(everything).not.toContain('news.jfouiuc.org')
  })

  it('links to other sites safely', () => {
    for (const { href } of [...profiles, press]) expect(href).toMatch(/^https:\/\//)
  })
})
