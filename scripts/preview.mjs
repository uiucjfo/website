/**
 * Serves .output/public the way GitHub Pages does: /about answers with about.html, folders with their index.html,
 * and everything unknown with 404.html. Usage: node scripts/preview.mjs [port]
 */
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createGzip } from 'node:zlib'

const root = fileURLToPath(new URL('../.output/public', import.meta.url))
const port = Number(process.argv[2] || process.env.PORT || 4173)

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.avif': 'image/avif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webm': 'video/webm',
}
const zipped = new Set(['.html', '.js', '.css', '.json', '.webmanifest', '.xml', '.txt', '.md', '.svg'])

const file = async path => (await stat(path).catch(() => null))?.isFile() ? path : null

async function find(url) {
  const path = join(root, normalize(decodeURIComponent(url)))
  if (!path.startsWith(root)) return null
  if (url.endsWith('/')) return file(join(path, 'index.html'))
  return await file(path) || await file(`${path}.html`) || file(join(path, 'index.html'))
}

createServer(async (request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost')
  const found = await find(pathname).catch(() => null)
  const path = found || join(root, '404.html')
  const extension = extname(path)
  const { size } = await stat(path)
  const headers = { 'content-type': types[extension] || 'application/octet-stream', 'cache-control': 'max-age=600' }

  // Browsers ask for films in pieces.
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range || '')
  if (found && range && !zipped.has(extension)) {
    const start = range[1] ? Number(range[1]) : size - Number(range[2])
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1
    response.writeHead(206, { ...headers, 'accept-ranges': 'bytes', 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': end - start + 1 })
    return createReadStream(path, { start, end }).pipe(response)
  }

  const zip = zipped.has(extension) && /\bgzip\b/.test(request.headers['accept-encoding'] || '')
  response.writeHead(found ? 200 : 404, zip ? { ...headers, 'content-encoding': 'gzip' } : { ...headers, 'accept-ranges': 'bytes', 'content-length': size })
  if (request.method === 'HEAD') return response.end()
  zip ? createReadStream(path).pipe(createGzip()).pipe(response) : createReadStream(path).pipe(response)
}).listen(port, () => console.log(`http://localhost:${port}`))
