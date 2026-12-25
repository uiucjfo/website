/**
 * Fetches the Chinese typeface for headlines, with only the characters that the site shows in it. A whole Chinese font
 * weighs several megabytes. Run it when a new Chinese title looks different from the others:
 *
 *   pnpm build && pnpm fonts && pnpm build
 *   pnpm fonts --check     only says what is missing
 *
 * It looks at the built pages in a browser, so it needs `pnpm exec playwright install chromium` once.
 * Noto Serif SC, SIL Open Font License.
 */
import { spawn } from 'node:child_process'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const path = name => fileURLToPath(new URL(`../${name}`, import.meta.url))
const css = path('app/assets/css/song.css')
const port = 4199

async function charactersOnPages() {
  const server = spawn(process.execPath, [path('scripts/preview.mjs'), String(port)], { stdio: ['ignore', 'pipe', 'inherit'] })
  await new Promise(resolve => server.stdout.once('data', resolve))
  const browser = await chromium.launch()
  try {
    const context = await browser.newContext({ reducedMotion: 'reduce', baseURL: `http://localhost:${port}` })
    const page = await context.newPage()
    const lists = await Promise.all(['en-US', 'zh-Hans'].map(async language => (await context.request.get(`/__sitemap__/${language}.xml`)).text()))
    const found = { en: new Set(), zh: new Set() }
    for (const [index, language] of ['en', 'zh'].entries()) {
      for (const [, url] of lists[index].matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)) {
        await page.goto(url || '/')
        const text = await page.evaluate(() => {
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
          let all = ''
          while (walker.nextNode()) if (/JFO (Display|Song)/.test(getComputedStyle(walker.currentNode.parentElement).fontFamily)) all += walker.currentNode.data
          return all
        })
        for (const character of text.match(/[\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]/g) ?? []) found[language].add(character)
      }
    }
    return found
  }
  finally {
    await browser.close()
    server.kill()
  }
}

const hex = character => `U+${character.codePointAt(0).toString(16).toUpperCase()}`
const { en, zh } = await charactersOnPages()

const known = await readFile(css, 'utf8').catch(() => '')
const missing = [...new Set([...en, ...zh])].filter(character => !known.includes(hex(character)))
if (process.argv.includes('--check')) {
  if (missing.length) console.log(`::warning::The Chinese typeface lacks ${missing.join('')}. The page shows them in another font. Run: pnpm fonts`)
  else console.log(`All ${new Set([...en, ...zh]).size} characters are there`)
  process.exit(0)
}

// English pages show a few Chinese names. They load the first file only, Chinese pages load both.
const parts = [[...en].sort(), [...zh].filter(character => !en.has(character)).sort()]
let rules = '/* Written by scripts/fonts.mjs. Noto Serif SC, SIL Open Font License. */\n'
for (const [i, characters] of parts.entries()) {
  const query = new URLSearchParams({ family: 'Noto Serif SC:wght@500', text: characters.join('') })
  const answer = await fetch(`https://fonts.googleapis.com/css2?${query}`, {
    headers: { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36' },
  }).then(response => response.text())
  const url = /url\((https:[^)]+)\) format\('woff2'\)/.exec(answer)?.[1]
  if (!url) throw new Error('The font service did not answer with a font')
  const font = Buffer.from(await fetch(url).then(response => response.arrayBuffer()))
  await writeFile(path(`app/assets/fonts/song-${i + 1}.woff2`), font)
  rules += `
@font-face {
  font-family: 'JFO Song';
  src: url('~/assets/fonts/song-${i + 1}.woff2') format('woff2');
  font-weight: 500;
  font-display: swap;
  unicode-range: ${characters.map(hex).join(', ')};
}
`
  console.log(`song-${i + 1}.woff2: ${characters.length} characters, ${Math.round(font.length / 1024)} KB`)
}
await writeFile(css, rules)
