import { expect, test } from '@playwright/test'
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

test('the header steps aside on the way down and comes back on the way up', async ({ page }) => {
  await page.goto('/about')
  const bottom = () => page.getByRole('banner').evaluate(header => Math.round(header.getBoundingClientRect().bottom))
  await page.mouse.wheel(0, 900)
  await expect.poll(bottom).toBeLessThanOrEqual(0)
  await page.mouse.wheel(0, -200)
  await expect.poll(bottom).toBeGreaterThan(40)
})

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
  const link = page.locator('.board').getByRole('link', { name: 'Fall Concert with VGMC' })
  await link.focus()
  await expect.poll(() => link.evaluate(one => getComputedStyle(one.closest('.facts')!).opacity)).toBe('1')
  await expect(link).toBeInViewport()
  expect(problems).toEqual([])
})
