import { expect, type Page, test } from '@playwright/test'
import { watch } from './site'

test.describe('languages', () => {
  test.use({ locale: 'zh-CN' })

  test('English comes first, for everybody', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL('/')
    await expect(page.getByRole('link', { name: 'Join JFO' }).first()).toBeVisible()
  })

  test('the switch leads to the same page and stays in that language', async ({ page }) => {
    await page.goto('/divisions/choir')
    await page.getByRole('banner').getByRole('link', { name: '中文' }).click()
    await expect(page).toHaveURL('/zh/divisions/choir')
    await expect(page.locator('h1')).toHaveText('合唱团')
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hans')
    await page.getByRole('banner').getByRole('link', { name: '演出' }).click()
    await expect(page).toHaveURL('/zh/shows')
    await page.getByRole('banner').getByRole('link', { name: 'English' }).click()
    await expect(page).toHaveURL('/shows')
    await expect(page.locator('h1')).toHaveText('Shows')
  })

  test('footer and header agree on the language after a switch', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('banner').getByRole('link', { name: '中文' }).click()
    await expect(page).toHaveURL('/zh')
    const footer = page.getByRole('contentinfo')
    await expect(footer.getByRole('link', { name: 'English' })).toHaveAttribute('href', '/')
    await footer.getByRole('link', { name: '入团与会费' }).click()
    await expect(page).toHaveURL('/zh/membership')
    await footer.getByRole('link', { name: 'English' }).click()
    await expect(page).toHaveURL('/membership')
  })

  test('an unknown Chinese address leads on in Chinese', async ({ page }) => {
    await page.goto('/zh/nothing')
    await expect(page.locator('h1')).toHaveText('台上空无一人。')
    await expect(page.getByRole('link', { name: '回到首页' })).toHaveAttribute('href', '/zh')
    await expect(page.getByRole('contentinfo').getByRole('link', { name: '章程' })).toHaveAttribute('href', '/zh/charter')
  })

  test('every page names its counterpart for search engines', async ({ page }) => {
    await page.goto('/zh/about')
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', 'https://jfouiuc.org/about')
    await expect(page.locator('link[hreflang="zh-Hans"]')).toHaveAttribute('href', 'https://jfouiuc.org/zh/about')
    await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute('href', 'https://jfouiuc.org/about')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://jfouiuc.org/zh/about')
  })
})

test('the charter in Chinese says that the English one counts', async ({ page }) => {
  await page.goto('/zh/charter')
  await expect(page.getByText('以英文版为准')).toBeVisible()
  await page.getByRole('link', { name: '英文版' }).click()
  await expect(page).toHaveURL('/charter')
})

test('the film can be paused', async ({ page }) => {
  await page.goto('/')
  const paused = () => page.locator('video').evaluate((film: HTMLVideoElement) => film.paused)
  await page.getByRole('button', { name: 'Pause film' }).click({ timeout: 15_000 })
  expect(await paused()).toBe(true)
  await page.getByRole('button', { name: 'Play film' }).click()
  await expect.poll(paused).toBe(false)
})

test('the film rests while nobody can see it', async ({ page }) => {
  await page.goto('/')
  const paused = () => page.locator('video').evaluate((film: HTMLVideoElement) => film.paused)
  await expect.poll(paused, { timeout: 15_000 }).toBe(false)
  await page.evaluate(() => scrollTo(0, innerHeight * 4))
  await expect.poll(paused).toBe(true)
  await page.evaluate(() => scrollTo(0, 0))
  await expect.poll(paused).toBe(false)
})

test('the keyboard goes on where a link led', async ({ page }) => {
  await page.goto('/')
  await page.waitForFunction(() => (window as unknown as { useNuxtApp?: unknown }).useNuxtApp || document.querySelector('.pause:not(.waiting)'))
  await page.getByRole('link', { name: 'See the shows' }).focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/#shows')
  await page.keyboard.press('Tab')
  expect(await page.evaluate(() => !!document.activeElement?.closest('#shows'))).toBe(true)

  await page.goto('/divisions')
  await page.getByRole('main').getByRole('link', { name: /Choir/ }).focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/divisions/choir')
  await expect(page.locator('#main')).toBeFocused()
})

test('the menu works with the keyboard on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const button = page.getByRole('button', { name: 'Menu' })
  await button.focus()
  await page.keyboard.press('Enter')
  const menu = page.getByRole('dialog', { name: 'Menu' })
  await expect(menu).toBeVisible()
  await expect(menu.getByRole('button', { name: 'Close' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeHidden()
  await expect(button).toBeFocused()
  await button.click()
  await menu.getByRole('link', { name: 'Shows' }).click()
  await expect(page).toHaveURL('/shows')
  await expect(menu).toBeHidden()
})

test.describe('the header', () => {
  const bottom = (page: Page) => page.getByRole('banner').evaluate(header => Math.round(header.getBoundingClientRect().bottom))
  /** The dark ground behind it, from 0 to 1. */
  const ground = (page: Page) => page.getByRole('banner').evaluate(header => Number(getComputedStyle(header, '::after').opacity))

  test('steps aside on the way down and comes back on the way up', async ({ page }) => {
    await page.goto('/about')
    await page.mouse.wheel(0, 900)
    await expect.poll(() => bottom(page)).toBeLessThanOrEqual(0)
    await page.mouse.wheel(0, -200)
    await expect.poll(() => bottom(page)).toBeGreaterThan(40)
    await expect.poll(() => ground(page)).toBe(1)
  })

  test('has no dark ground at the top, not even for a moment', async ({ page }) => {
    await page.goto('/')
    for (let i = 0; i < 14; i++) {
      await page.mouse.wheel(0, 15)
      await page.waitForTimeout(40)
      expect(await ground(page)).toBe(0)
    }
  })

  test('does not flicker when a hand trembles', async ({ page }) => {
    await page.goto('/about')
    await page.mouse.wheel(0, 900)
    await expect.poll(() => bottom(page)).toBeLessThanOrEqual(0)
    for (const move of [-9, 9, -12, 12, -9, 9]) {
      await page.mouse.wheel(0, move)
      await page.waitForTimeout(90)
      expect(await bottom(page)).toBeLessThanOrEqual(0)
    }
  })

  test('leads back to the beginning of the page one is on, and is not stuck after that', async ({ page }) => {
    for (const [path, link] of [['/shows', 'Shows'], ['/', 'Jasmine Field Orchestra, home page']] as const) {
      await page.goto(path)
      await page.mouse.wheel(0, 2000)
      await expect.poll(() => bottom(page)).toBeLessThanOrEqual(0)
      await page.mouse.wheel(0, -200)
      await expect.poll(() => bottom(page)).toBeGreaterThan(40)
      await page.getByRole('banner').getByRole('link', { name: link }).click()
      await expect.poll(() => page.evaluate(() => scrollY), { timeout: 8000 }).toBe(0)
      await page.mouse.wheel(0, 900)
      await expect.poll(() => bottom(page)).toBeLessThanOrEqual(0)
    }
  })

  test('keeps the page still behind the open menu and is not stuck after closing it', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/about')
    await page.getByRole('button', { name: 'Menu' }).click()
    await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible()
    await page.mouse.move(200, 400)
    await page.mouse.wheel(0, 900)
    await page.waitForTimeout(300)
    expect(await page.evaluate(() => scrollY)).toBe(0)
    await page.getByRole('button', { name: 'Close' }).click()
    await page.mouse.wheel(0, 900)
    await expect.poll(() => bottom(page)).toBeLessThanOrEqual(0)
  })

  test('is there for everybody who uses the keyboard', async ({ page }) => {
    await page.goto('/about')
    await page.mouse.wheel(0, 900)
    await expect.poll(() => bottom(page)).toBeLessThanOrEqual(0)
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await expect.poll(() => bottom(page)).toBeGreaterThan(40)
  })
})

for (const [path, line] of [['/', 'Made by FantasticTony with ❤️ for JFO'], ['/zh', 'FantasticTony 用 ❤️ 为 JFO 制作']] as const) {
  test(`the footer of ${path} names the maker of the site`, async ({ page }) => {
    await page.goto(path)
    const footer = page.getByRole('contentinfo')
    await expect(footer.getByText(line)).toBeVisible()
    await expect(footer.getByRole('link', { name: 'FantasticTony' })).toHaveAttribute('href', 'https://ftan.dev')
  })
}

test('upcoming events lead to the events page', async ({ page }) => {
  await page.goto('/shows')
  await expect(page.getByRole('link', { name: 'See upcoming events' })).toHaveAttribute('href', 'https://oes.events/jfouiuc')
})

test('members learn how they pay, and pay nothing here', async ({ page }) => {
  await page.goto('/membership')
  await expect(page.getByText('Once you join, watch your email for a message about membership payment.', { exact: true })).toBeVisible()
  await page.getByText('When do I pay, and how?').click()
  await expect(page.getByText('You do not have to pay anything on this website.')).toBeVisible()
  await expect(page.locator('form, iframe, stripe-buy-button')).toHaveCount(0)
})

test('somebody who walks through the shows with the keyboard sees each one', async ({ page }) => {
  const problems = watch(page)
  await page.goto('/')
  const link = page.locator('.board h3 a').nth(2)
  await link.focus()
  await expect.poll(() => link.evaluate(one => getComputedStyle(one.closest('.facts')!).opacity)).toBe('1')
  await expect(link).toBeInViewport()
  expect(problems).toEqual([])
})
