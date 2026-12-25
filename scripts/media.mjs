/**
 * Turns the originals into the sizes the site needs, and writes app/data/media.json.
 * Usage: pnpm media [id ...]   Without ids, everything that is new or changed.
 */
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { photos } from './media.config.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const originals = process.env.JFO_ORIGINALS || join(root, 'originals')
const out = join(root, 'public/media/photos')
const manifestPath = join(root, 'app/data/media.json')

const presets = {
  scene: { widths: [960, 1440, 1920, 2560], avif: 58, webp: 76 },
  photo: { widths: [480, 960, 1600], avif: 54, webp: 74 },
  poster: { widths: [360, 720, 1080], avif: 56, webp: 78 },
}

const time = path => stat(path).then(s => s.mtimeMs, () => 0)
const only = process.argv.slice(2)
const manifest = JSON.parse(await readFile(manifestPath, 'utf8').catch(() => '{}'))
const available = await readdir(originals).catch(() => [])
await mkdir(out, { recursive: true })

for (const id of only) if (!photos[id]) throw new Error(`${id} is not described in scripts/media.config.mjs`)

async function prepare([id, photo]) {
  const depth = await time(join(root, `public/media/relief/${id}.webp`)) > 0
  const describe = data => { manifest[id] = { ...data, focus: photo.focus ?? [0.5, 0.5], alt: photo.alt, ...(depth && { depth: true }) } }

  const file = available.find(name => name.replace(/\.(jpe?g|png)$/i, '') === id)
  if (!file) {
    if (!manifest[id]) throw new Error(`originals/${id}.jpg is missing`)
    return describe(manifest[id])
  }

  const source = join(originals, file)
  const preset = presets[photo.sizes]
  // Rotated as the camera says, without the hidden data that cameras add.
  const image = sharp(source, { limitInputPixels: false }).autoOrient()
  const { autoOrient: { width, height } } = await image.metadata()
  const widths = preset.widths.filter(size => size < width)
  if (widths.length < preset.widths.length && widths.at(-1) !== width) widths.push(width)

  const newest = join(out, `${id}-${widths.at(-1)}.webp`)
  if (!only.length && manifest[id] && await time(newest) > await time(source)) return describe(manifest[id])

  await Promise.all(widths.flatMap((size) => {
    const resized = image.clone().resize(size, null, { kernel: 'lanczos3' })
    return [
      resized.clone().avif({ quality: preset.avif, effort: 4, chromaSubsampling: '4:4:4' }).toFile(join(out, `${id}-${size}.avif`)),
      resized.clone().webp({ quality: preset.webp, effort: 5, smartSubsample: true }).toFile(join(out, `${id}-${size}.webp`)),
    ]
  }))

  const data = await image.clone().resize(1, 1, { fit: 'fill' }).removeAlpha().raw().toBuffer()
  const color = `#${[...data].map(value => value.toString(16).padStart(2, '0')).join('')}`
  describe({ width, height, widths, color })
  console.log(id, widths.join(' '))
}

const queue = Object.entries(photos).filter(([id]) => !only.length || only.includes(id))
await Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) await prepare(queue.shift()) }))

const known = Object.keys(photos).filter(id => manifest[id])
await writeFile(manifestPath, `${JSON.stringify(Object.fromEntries(known.map(id => [id, manifest[id]])), null, 2)}\n`)
console.log(`${known.length} photographs in app/data/media.json`)
