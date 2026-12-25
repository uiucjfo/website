import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { overflow, pages, watch } from './site'

test('the sitemaps list exactly the pages of the site', async ({ request }) => {
  const maps = await Promise.all(['en-US', 'zh-Hans'].map(async language => (await request.get(`/__sitemap__/${language}.xml`)).text()))
  const listed = maps.flatMap(map => [...map.matchAll(/<loc>https:\/\/jfouiuc\.org([^<]*)<\/loc>/g)].map(match => match[1] || '/'))
  expect(listed.sort()).toEqual([...pages].sort())
})

for (const path of pages) {
  test.describe(path, () => {
    // Without motion everything is in its place at once, so the checks see the whole page.
    test.use({ contextOptions: { reducedMotion: 'reduce' } })

    test('opens without a problem and can be used by everybody', async ({ page }) => {
      const problems = watch(page)
      await page.goto(path)
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.locator('html')).toHaveAttribute('lang', path.startsWith('/zh') ? 'zh-Hans' : 'en-US')
      expect(await overflow(page)).toBeLessThanOrEqual(0)

      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
      expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map(node => node.target).slice(0, 4).join(' | ')}`)).toEqual([])
      expect(problems).toEqual([])
    })

    test('fits on a phone', async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 })
      await page.goto(path)
      expect(await overflow(page)).toBeLessThanOrEqual(0)
    })

    test('has no dead links', async ({ page, request }) => {
      await page.goto(path)
      const links = await page.locator('a[href]').evaluateAll(all => [...new Set(all.map(one => (one as HTMLAnchorElement).href))])
      const own = links.filter(link => link.startsWith('http://localhost')).map(link => new URL(link))
      for (const { pathname } of own) expect((await request.get(pathname)).status(), pathname).toBe(200)
      for (const { pathname, hash } of own.filter(link => link.hash)) {
        const html = pathname === new URL(page.url()).pathname ? await page.content() : await (await request.get(pathname)).text()
        expect(html, pathname + hash).toContain(`id="${hash.slice(1)}"`)
      }
      for (const link of links.filter(link => !link.startsWith('http://localhost'))) expect(link).toMatch(/^(https:\/\/|mailto:hello@jfouiuc\.com)/)
    })
  })
}

test('addresses with a slash at the end work', async ({ request }) => {
  for (const path of pages.filter(path => path !== '/')) expect((await request.get(`${path}/`)).status(), path).toBe(200)
})

test('the pages of the old site still have their addresses', async ({ request }) => {
  for (const path of ['/index.html', '/about.html', '/membership.html', '/charter.html', '/sitemap.xml', '/robots.txt']) expect((await request.get(path)).status(), path).toBe(200)
})

test('an unknown address says so in both languages', async ({ page }) => {
  const response = await page.goto('/nothing/here')
  expect(response!.status()).toBe(404)
  await expect(page.locator('h1')).toHaveText('Nobody on stage.')
  await expect(page.getByText('这个页面不存在')).toBeVisible()
  await page.getByRole('link', { name: 'Go to the home page' }).click()
  await expect(page.locator('h1')).toHaveText('Jasmine Field Orchestra')
})
