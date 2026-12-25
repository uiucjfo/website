import type { Page } from '@playwright/test'

const names = ['', '/divisions', '/divisions/symphonic', '/divisions/modern-chinese-orchestra', '/divisions/choir', '/divisions/live-bands', '/shows', '/about', '/membership', '/charter']
/** Every page in both languages. */
export const pages = [...names.map(name => name || '/'), ...names.map(name => `/zh${name}`)]

/** Collects everything that goes wrong while a page is open. */
export function watch(page: Page) {
  const problems: string[] = []
  page.on('pageerror', error => problems.push(error.message))
  page.on('console', (message) => {
    // The graphics chip of the test computer is a program and warns that it is slow.
    if (['error', 'warning'].includes(message.type()) && !/GL Driver|WebGL/.test(message.text())) problems.push(message.text())
  })
  page.on('response', (response) => { if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`) })
  return problems
}

/** How far the page is wider than the window. */
export const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
