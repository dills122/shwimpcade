// Shows the built site on this computer as it will be on the web: the arcade from dist/,
// and everything beside it (the games) from the real site.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { Readable } from 'node:stream'
import config from '../astro.config.mjs'

const port = 5210, base = config.base + '/', dist = path.resolve('dist')
const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2' }

async function arcade(name, res) {
  const file = path.join(dist, name.endsWith('/') || !name ? name + 'index.html' : name)
  const body = file.startsWith(dist + path.sep) && await readFile(file).catch(() => null)
  res.writeHead(body ? 200 : 404, { 'content-type': body ? types[path.extname(file).slice(1)] ?? 'application/octet-stream' : types.html, 'cache-control': 'no-cache' })
  res.end(body || await readFile(path.join(dist, '404.html')))
}

async function game(req, res) {
  const headers = req.headers.range ? { range: req.headers.range } : {}
  const answer = await fetch(config.site + req.url, { method: req.method, headers })
  const kept = [...answer.headers].filter(([name]) => ['content-type', 'content-range', 'accept-ranges', 'cache-control'].includes(name))
  res.writeHead(answer.status, Object.fromEntries(kept))
  answer.body ? Readable.fromWeb(answer.body).on('error', () => res.destroy()).pipe(res) : res.end()
}

createServer(async (req, res) => {
  try {
    if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end()
    const { pathname } = new URL(req.url, 'http://localhost')
    if (pathname === '/' || pathname === config.base) return res.writeHead(302, { location: base }).end()
    await (pathname.startsWith(base) ? arcade(decodeURIComponent(pathname.slice(base.length)), res) : game(req, res))
  } catch (error) {
    console.error(req.url, error.message)
    res.headersSent ? res.destroy() : res.writeHead(502).end()
  }
}).listen(port, 'localhost', () => console.log(`http://localhost:${port}${base}`))
