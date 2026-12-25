/**
 * Fetches the Chinese typeface with only the characters that the site uses. Run it after adding Chinese text:
 *   pnpm fonts
 * The test "has every Chinese character" says when it is needed. Noto Serif SC, SIL Open Font License.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const files = (await readdir(join(root, 'app'), { recursive: true })).filter(name => /\.(vue|ts|md)$/.test(name))
const text = (await Promise.all(files.map(name => readFile(join(root, 'app', name), 'utf8')))).join('')
const characters = [...new Set(text.match(/[\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]/g))].sort().join('')

const query = new URLSearchParams({ family: 'Noto Serif SC:wght@500', text: characters })
const css = await fetch(`https://fonts.googleapis.com/css2?${query}`, {
  headers: { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36' },
}).then(response => response.text())
const url = /url\((https:[^)]+)\) format\('woff2'\)/.exec(css)?.[1]
if (!url) throw new Error('The font service did not answer with a font')

await writeFile(join(root, 'app/assets/fonts/noto-serif-sc.woff2'), Buffer.from(await fetch(url).then(response => response.arrayBuffer())))
await writeFile(join(root, 'app/assets/fonts/noto-serif-sc.txt'), `${characters}\n`)
console.log(`${characters.length} characters`)
