import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { divisions } from '~/data/divisions'
import en from '../i18n/locales/en'
import zh from '../i18n/locales/zh'

const share = join(__dirname, '../public/media/share')

describe.each([
  // Search engines cut off longer texts. Chinese characters are twice as wide.
  { language: 'en', texts: en, title: [15, 60], description: [110, 165] },
  { language: 'zh', texts: zh, title: [8, 42], description: [55, 95] },
] as const)('search results in $language', ({ language, texts, title, description }) => {
  const pages = [
    { share: 'home', title: texts.home.title, description: texts.nuxtSiteConfig.description, plain: true },
    ...(['divisions', 'shows', 'about', 'membership', 'charter'] as const).map(page => ({ share: page, title: texts[page].title, description: texts[page].description })),
    ...divisions.map(division => ({ share: division.slug, title: division.title[language], description: division.description[language] })),
  ]

  it('have titles and descriptions of the right length', () => {
    for (const page of pages) {
      const full = 'plain' in page ? page.title : `${page.title} | JFO`
      expect(full.length, full).toBeGreaterThanOrEqual(title[0])
      expect(full.length, full).toBeLessThanOrEqual(title[1])
      expect(page.description.length, page.description).toBeGreaterThanOrEqual(description[0])
      expect(page.description.length, page.description).toBeLessThanOrEqual(description[1])
    }
  })

  it('say something different on every page', () => {
    expect(new Set(pages.map(page => page.title)).size).toBe(pages.length)
    expect(new Set(pages.map(page => page.description)).size).toBe(pages.length)
  })

  it('have a share picture', () => {
    for (const page of pages) expect(existsSync(join(share, `${page.share}-${language}.jpg`)), page.share).toBe(true)
  })
})
