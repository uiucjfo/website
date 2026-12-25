import { parseCharter } from '~/utils/charter'
import type { Language } from '~/utils/language'

/**
 * To publish a new version, replace the text in charter.en.md, translate the changes in charter.zh.md, and change
 * these lines. The test compares both languages clause by clause.
 */
export const edition = { version: '1.0.2', year: 2026, author: 'Tony An' }

/** Only the language of the page gets loaded. */
export async function loadCharter(language: Language) {
  const { default: text } = await (language === 'zh' ? import('~/data/charter.zh.md?raw') : import('~/data/charter.en.md?raw'))
  return parseCharter(text)
}
