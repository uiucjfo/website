import { expect, test } from '@playwright/test'
import { pretendGraphicsCard, watch } from './site'

const scroll = (page: import('@playwright/test').Page, cue: number) => page.evaluate((i) => {
  const article = document.querySelectorAll<HTMLElement>('.cue')[i]!
  scrollTo(0, article.offsetTop + (article.offsetHeight - innerHeight) / 2)
}, cue)

test('the camera takes over and shows the scenes', async ({ page }) => {
  const problems = watch(page)
  await pretendGraphicsCard(page)
  await page.goto('/')
  await expect(page.locator('.journey')).toHaveClass(/live/, { timeout: 20_000 })
  await scroll(page, 2)
  await expect(page.locator('.cue').nth(2)).toHaveClass(/ready/, { timeout: 20_000 })
  await expect(page.locator('.cue').nth(2).locator('picture')).toBeHidden()
  await expect.poll(() => page.locator('.cue').nth(2).evaluate(cue => cue.style.getPropertyValue('--light')), { timeout: 15_000 }).toBe('1')
  await expect(page.getByRole('heading', { name: 'Symphonic Division' })).toBeInViewport()
  expect(problems).toEqual([])
})

test.describe('without motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test('photographs stand still and nothing plays', async ({ page }) => {
    await page.goto('/')
    await page.waitForTimeout(3500)
    expect(await page.locator('video').evaluate((film: HTMLVideoElement) => film.paused)).toBe(true)
    await expect(page.locator('.journey')).not.toHaveClass(/live/)
    await scroll(page, 3)
    await expect(page.locator('.cue').nth(3).locator('img')).toBeInViewport()
    // The shows hang below each other instead of behind each other.
    const tops = await page.locator('.board .show').evaluateAll(all => all.map(one => Math.round(one.getBoundingClientRect().top)))
    expect(new Set(tops).size).toBe(tops.length)
  })
})

test('without WebGL the photographs stay', async ({ page }) => {
  await page.addInitScript(() => {
    const real = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, kind: string, ...rest: unknown[]) {
      return /webgl/.test(kind) ? null : (real as (...all: unknown[]) => unknown).call(this, kind, ...rest)
    } as typeof real
  })
  await page.goto('/')
  await page.waitForTimeout(4000)
  await scroll(page, 4)
  await expect(page.locator('.cue').nth(4).locator('img')).toBeInViewport()
  await expect(page.locator('.journey')).not.toHaveClass(/live/)
})

test('without a graphics card the photographs stay and the page answers at once', async ({ page }) => {
  await page.goto('/')
  await page.waitForTimeout(4000)
  await expect(page.locator('.journey')).not.toHaveClass(/live/)
  // Drawn by the processor, every picture of the 3D scenes would block the page for a second or two.
  const slowest = await page.evaluate(async () => {
    let slowest = 0
    for (let i = 1; i <= 20; i++) {
      const before = performance.now()
      scrollTo(0, i * 200)
      await new Promise(requestAnimationFrame)
      slowest = Math.max(slowest, performance.now() - before)
    }
    return slowest
  })
  expect(slowest).toBeLessThan(400)
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('everything can be read', async ({ page }) => {
    await page.goto('/zh')
    await expect(page.locator('h1')).toBeVisible()
    for (const name of ['交响乐团', '民乐', '合唱团', '流行乐团']) await expect(page.getByRole('heading', { name, exact: true }).first()).toBeVisible()
    await page.goto('/membership')
    await expect(page.getByText('Who can join?')).toBeVisible()
  })
})

for (const path of ['/', '/divisions/choir', '/shows']) {
  test(`${path} stays still while it loads and when the camera takes over`, async ({ page }) => {
    await pretendGraphicsCard(page)
    await page.addInitScript(() => {
      const moved = window as unknown as { moved: number }
      moved.moved = 0
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & { value: number, hadRecentInput: boolean })[]) if (!entry.hadRecentInput) moved.moved += entry.value
      }).observe({ type: 'layout-shift', buffered: true })
    })
    await page.goto(path)
    if (path !== '/shows') await expect(page.locator('.live').first()).toBeAttached({ timeout: 20_000 })
    await page.waitForTimeout(1500)
    // Search engines call everything below 0.1 good.
    expect(await page.evaluate(() => (window as unknown as { moved: number }).moved)).toBeLessThan(0.05)
  })
}
