/**
 * Makes the pictures that messengers and social networks show for a link, 1200 x 630, one per page and language, and
 * the icons for browser tabs and home screens. Run `pnpm share` after changing a title, a logo or a photograph.
 * Needs `pnpm exec playwright install chromium` once.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'
import sharp from 'sharp'
import { divisions } from '../app/data/divisions.ts'
import { site } from '../app/data/site.ts'
import en from '../i18n/locales/en.ts'
import zh from '../i18n/locales/zh.ts'

const path = name => fileURLToPath(new URL(`../${name}`, import.meta.url))
const data = async (name, type) => `data:${type};base64,${(await readFile(path(name))).toString('base64')}`
const manifest = JSON.parse(await readFile(path('app/data/media.json'), 'utf8'))

/** Each page: the name of its file, a photograph, and what it says. */
const pages = [
  { name: 'home', photo: 'house', title: { en: site.name, zh: site.name }, line: site.tagline },
  { name: 'divisions', photo: 'symphonic-close', title: { en: en.divisions.heading, zh: zh.divisions.heading }, line: { en: divisions.map(one => one.name.en).join(', '), zh: divisions.map(one => one.name.zh).join('、') } },
  ...divisions.map(one => ({ name: one.slug, photo: one.opening, title: one.name, line: one.summary })),
  { name: 'shows', photo: 'live-bands-wide', title: { en: en.shows.heading, zh: zh.shows.heading }, line: { en: en.shows.lead, zh: zh.shows.lead } },
  { name: 'about', photo: 'everyone', title: { en: 'Since 2012', zh: zh.about.since }, line: { en: en.about.heading, zh: zh.about.heading } },
  { name: 'membership', photo: 'drum-kit', title: { en: en.membership.heading, zh: zh.membership.heading }, line: { en: en.membership.lead, zh: zh.membership.lead } },
  { name: 'charter', photo: 'symphonic-wide', title: { en: en.pages.charter, zh: zh.pages.charter }, line: { en: 'Version 1.0.2, 2026', zh: '2026 年，1.0.2 版' } },
]

const fonts = `
  @font-face { font-family: Display; src: url(${await data('app/assets/fonts/noto-serif-display.woff2', 'font/woff2')}); font-weight: 300 800 }
  @font-face { font-family: Song; src: url(${await data('app/assets/fonts/song-1.woff2', 'font/woff2')}) }
  @font-face { font-family: Song2; src: url(${await data('app/assets/fonts/song-2.woff2', 'font/woff2')}) }
  @font-face { font-family: Text; src: url(${await data('app/assets/fonts/instrument-sans.woff2', 'font/woff2')}); font-weight: 400 700 }`
const logo = await data('public/media/logo/jfo-on-dark.svg', 'image/svg+xml')

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await mkdir(path('public/media/share'), { recursive: true })
for (const { name, photo, title, line } of pages) {
  const { focus } = manifest[photo]
  const picture = await data(`public/media/photos/${photo}-1440.webp`, 'image/webp')
  for (const language of ['en', 'zh']) {
    const size = name === 'home' ? 168 : title[language].length > (language === 'zh' ? 6 : 15) ? 122 : 176
    await page.setContent(`<html lang="${language === 'zh' ? 'zh-Hans' : 'en'}"><style>${fonts}
      * { margin: 0; box-sizing: border-box }
      body { position: relative; display: grid; align-content: end; height: 630px; padding: 48px 56px; overflow: hidden; background: #000; color: #fff }
      img.photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: ${focus[0] * 100}% ${focus[1] * 100}% }
      body::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, #000000e0, #00000085 44%, #00000014 80%, #00000078) }
      h1, p, img.logo { position: relative; z-index: 1 }
      h1 { max-width: 1000px; font: 500 ${size}px/${language === 'zh' && name !== 'home' ? 1.12 : 0.9} Display, Song, Song2; letter-spacing: -.012em; text-wrap: balance }
      p { max-width: 900px; margin-top: 20px; font: 500 30px/1.35 Text, sans-serif; text-wrap: balance }
      img.logo { position: absolute; top: 40px; left: 48px; height: 104px }
    </style><img class="photo" src="${picture}"><img class="logo" src="${logo}"><h1>${title[language]}</h1><p>${line[language]}</p></html>`)
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(image => image.decode())) })
    await sharp(await page.screenshot()).jpeg({ quality: 82, mozjpeg: true }).toFile(path(`public/media/share/${name}-${language}.jpg`))
  }
}
await browser.close()

// Icons: the flame in the shape of a clef. On a phone it stands on black, in a browser tab on nothing.
const icon = await readFile(path('public/favicon.svg'))
const draw = (size, inner) => sharp(icon, { density: 600 }).resize(inner, inner, { fit: 'contain', background: '#0000' }).extend(Object.fromEntries(['top', 'bottom', 'left', 'right'].map((side, i) => [side, i % 2 ? Math.ceil((size - inner) / 2) : Math.floor((size - inner) / 2)])))
const onBlack = { background: '#070708' }
const save = async (image, name, flat = true) => writeFile(path(`public/${name}`), await sharp(await image.png().toBuffer()).flatten(flat ? onBlack : false).png({ palette: true, compressionLevel: 9 }).toBuffer())
await save(draw(180, 132).extend({ background: '#0000' }), 'apple-touch-icon.png')
await save(draw(192, 148), 'icon-192.png')
await save(draw(512, 392), 'icon-512.png')
await save(draw(512, 300), 'icon-maskable.png')

// An .ico is a small header in front of a PNG.
const png = await draw(32, 32).png().toBuffer()
const header = Buffer.alloc(22)
header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4)
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12)
header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18)
await writeFile(path('public/favicon.ico'), Buffer.concat([header, png]))
console.log(`${pages.length * 2} share pictures and the icons are ready`)
