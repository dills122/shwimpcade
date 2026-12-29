// Shows the built site on this computer as it will be on the web: the arcade from dist/,
// and everything beside it (the games) from the real site.
// The arcade's own pages show the real scores, but can't change them. SCORES shows those of another service instead.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { Readable } from 'node:stream'
import config from '../astro.config.mjs'
import { service } from '../src/data/boards.mjs'

const port = Number(process.env.PORT ?? 5210), scores = process.env.SCORES ?? service, base = config.base + '/', dist = path.resolve('dist')
const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2' }

async function arcade(name, res) {
  const file = path.join(dist, name.endsWith('/') || !name ? name + 'index.html' : name)
  let body = file.startsWith(dist + path.sep) && await readFile(file).catch(() => null)
  // The score service only answers the real site, so here its scores come through this server.
  if (body && /\.(html|js)$/.test(file)) body = body.toString().replaceAll(service, `http://localhost:${port}/-scores`)
  res.writeHead(body ? 200 : 404, { 'content-type': body ? types[path.extname(file).slice(1)] ?? 'application/octet-stream' : types.html, 'cache-control': 'no-cache' })
  res.end(body || await readFile(path.join(dist, '404.html')))
}

async function board(url, res) {
  const answer = await fetch(scores + url.pathname.slice('/-scores'.length) + url.search)
  res.writeHead(answer.status, { 'content-type': 'application/json' }).end(await answer.text())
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
    const url = new URL(req.url, 'http://localhost'), { pathname } = url
    if (pathname.startsWith('/-scores/')) return await board(url, res)
    if (pathname === '/' || pathname === config.base) return res.writeHead(302, { location: base }).end()
    await (pathname.startsWith(base) ? arcade(decodeURIComponent(pathname.slice(base.length)), res) : game(req, res))
  } catch (error) {
    console.error(req.url, error.message)
    res.headersSent ? res.destroy() : res.writeHead(502).end()
  }
}).listen(port, 'localhost', () => console.log(`http://localhost:${port}${base}`))
