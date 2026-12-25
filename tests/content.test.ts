import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { bands, divisions } from '~/data/divisions'
import { journey } from '~/data/journey'
import { media } from '~/data/media'
import { dues, questions, steps } from '~/data/membership'
import { press } from '~/data/press'
import { shows } from '~/data/shows'
import { joinLink, profiles, site } from '~/data/site'
import { departments, story, values, years } from '~/data/about'
import en from '../i18n/locales/en'
import zh from '../i18n/locales/zh'

const root = join(__dirname, '..')
const slugs = divisions.map(division => division.slug)

/** Every text file of the site. */
function sources(folder: string): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? sources(join(folder, entry.name)) : /\.(vue|ts|md|css)$/.test(entry.name) ? [join(folder, entry.name)] : [])
}
const everything = ['app', 'i18n'].flatMap(folder => sources(join(root, folder))).map(path => readFileSync(path, 'utf8')).join('\n')

describe('divisions', () => {
  it('are the four of JFO, with their own names', () => {
    expect(divisions.map(({ name }) => `${name.en} ${name.zh}`)).toEqual([
      'Symphonic Division 交响乐团', 'Modern Chinese Orchestra 民乐', 'Choir 合唱团', 'Live Bands 流行乐团',
    ])
  })

  it('have everything their page needs', () => {
    for (const division of divisions) {
      for (const id of [division.wide, division.close, division.opening]) expect(media[id]?.depth, id).toBe(true)
      for (const id of [division.portrait, ...division.gallery]) expect(media[id], id).toBeDefined()
      expect(division.gallery).not.toContain(division.opening)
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
    for (const show of shows.filter(show => show.kind === 'main')) expect(show.line?.en.length, show.id).toBeGreaterThan(20)
  })

  it('have been played', () => {
    const today = new Date().toISOString().slice(0, 10)
    for (const show of shows) expect(show.date <= today, `${show.id} is still to come. Announce it on ${site.events} and add it here after its day.`).toBe(true)
  })
})

describe('both languages', () => {
  /** Every text with its place, such as divisions.0.name. */
  const texts = (value: unknown, path = ''): [string, { en: string, zh: string }][] => {
    if (!value || typeof value !== 'object') return []
    if ('en' in value && 'zh' in value && typeof value.en === 'string') return [[path, value as { en: string, zh: string }]]
    return Object.entries(value).flatMap(([key, inner]) => texts(inner, `${path}.${key}`))
  }
  const strings = (value: object, path = ''): [string, string][] => Object.entries(value).flatMap(([key, inner]) => (typeof inner === 'string' ? [[`${path}.${key}`, inner]] : strings(inner, `${path}.${key}`)))

  it('have every text of the data files', () => {
    const all = texts({ divisions, shows, media, questions, steps, dues, departments, story, values, years, site })
    expect(all.length).toBeGreaterThan(150)
    for (const [path, text] of all) {
      expect(text.en.trim(), path).not.toBe('')
      expect(text.zh.trim(), path).not.toBe('')
      // Names that are the same in both languages are fine, forgotten sentences are not.
      if (text.en.length > 32) expect(text.zh, path).toMatch(/[\u4e00-\u9fff]/)
    }
  })

  it('have the same messages', () => {
    const [english, chinese] = [strings(en), strings(zh)]
    expect(chinese.map(([path]) => path)).toEqual(english.map(([path]) => path))
    for (const [path, text] of chinese) {
      if (path !== '.nuxtSiteConfig.name') expect(text, path).toMatch(/[\u4e00-\u9fff]/)
      expect(text.match(/\{\w+\}/g)?.sort(), path).toEqual(english.find(([other]) => other === path)![1].match(/\{\w+\}/g)?.sort())
    }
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
    expect(joinLink('en')).toMatch(/^(mailto:hello@jfouiuc\.com\?subject=|https:\/\/)/)
    expect(decodeURIComponent(joinLink('zh', divisions[0]!.name))).toContain('加入 JFO 交响乐团')
    for (const list of [questions.map(question => question.answer), steps.map(step => step.text)]) {
      expect(list.map(text => text.en).join(' ')).toContain('Once you join, watch your email for a message about membership payment.')
      expect(list.map(text => text.zh).join(' ')).toContain('请留意你的邮箱，我们会发邮件通知会费缴纳事宜')
    }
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
