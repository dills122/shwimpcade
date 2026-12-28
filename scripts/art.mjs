// Cut a 4:3 picture for every game and jam out of the artwork in its own repository.
// Pictures are fetched once into .art-cache/. Run `npm run art` after changing a crop,
// or `npm run art -- --fresh` to fetch them all again.
//
// art-source/ holds the few that can't be fetched: pictures taken from a running game
// ('shot') and the floppy jam's SVG covers, which only a browser draws properly.
import fs from 'node:fs'
import sharp from 'sharp'
import { everyGame, jams, byId, picks } from '../src/data/games.mjs'
import { get, rawFile, fingerprint } from './web.mjs'

const cache = '.art-cache', out = 'public/art'
if (process.argv.includes('--fresh')) fs.rmSync(cache, { recursive: true, force: true })
for (const dir of [cache, out, `${out}/large`]) fs.mkdirSync(dir, { recursive: true })

// Which version of each picture is in use, so that `npm run check` can tell when a game changes it.
const record = 'src/data/art.json'
const before = fs.existsSync(record) ? JSON.parse(fs.readFileSync(record)) : { files: {}, drawn: {} }
const used = { files: {}, drawn: {} }

async function download(repo, file) {
  const path = `${cache}/${repo}__${file.replaceAll('/', '_')}`
  if (!fs.existsSync(path)) {
    const res = await get(rawFile(repo, file))
    if (!res?.ok) throw new Error(`${res?.status ?? 'no answer'} ${rawFile(repo, file)}`)
    fs.writeFileSync(path, Buffer.from(await res.arrayBuffer()))
  }
  used.files[`${repo}/${file}`] = fingerprint(fs.readFileSync(path))
  return path
}

async function source(item, file) {
  const own = `art-source/${item.id}.webp`
  if (file === 'shot') return own
  if (!file.endsWith('.svg')) return download(item.repo, file)
  // Drawn by hand from the SVG. The SVG counts as used only once there's a new drawing of it.
  const key = `${item.repo}/${file}`
  used.drawn[item.id] = fingerprint(fs.readFileSync(own))
  if (used.drawn[item.id] === before.drawn[item.id] && before.files[key]) used.files[key] = before.files[key]
  else await download(item.repo, file)
  return own
}

async function cut(item, art, name, width, ratio, { quality = 80, large = false } = {}) {
  const [file, x, y, w] = art === 'shot' ? ['shot', 0, 0, 1] : art
  const image = sharp(await source(item, file))
  const size = await image.metadata()
  const crop = { left: Math.round(x * size.width), top: Math.round(y * size.height), width: Math.round(w * size.width) }
  crop.width = Math.min(crop.width, size.width - crop.left)
  crop.height = Math.min(Math.round(crop.width / ratio), size.height - crop.top)
  const wanted = crop.width / ratio
  if (wanted - crop.height > 4) console.warn(`${name}: crop is ${Math.round(wanted - crop.height)}px too short, trimming the sides`)
  const cutout = image.extract(crop).resize(width, Math.round(width / ratio), { fit: 'cover' })
  await cutout.clone().webp({ quality }).toFile(`${out}/${name}.webp`)
  // The game's own page shows its picture bigger, as far as the artwork allows.
  if (large) {
    const big = Math.max(width, Math.min(1040, crop.width))
    await image.clone().resize(big, Math.round(big / ratio), { fit: 'cover' }).webp({ quality: 76 }).toFile(`${out}/large/${name}.webp`)
  }
  const tiny = await cutout.clone().resize(12, Math.round(12 / ratio)).webp({ quality: 40 }).toBuffer()
  return `data:image/webp;base64,${tiny.toString('base64')}`
}

// A tiny blurred copy of each picture shows until the real one arrives.
const blur = {}
for (const item of [...everyGame, ...jams]) {
  const name = item.games ? `jam-${item.id}` : item.id
  try {
    blur[name] = await cut(item.games ? { ...item, id: name } : item, item.art, name, 560, 4 / 3, { large: !item.games })
  } catch (error) {
    console.error(`${name}: ${error.message}`)
    process.exitCode = 1
  }
}

const top = byId[picks[0]]
blur.hero = await cut(top, top.hero, 'hero', 1400, 16 / 9, { quality: 82 })

// The Lady's front page, for when somebody shares a link to it.
await cut({ id: 'ladys-hour' }, 'shot', 'ladys-hour', 1200, 1200 / 630)

// Shwimp, with the shrimp on her head, for the sign and the tab icon.
const shwimp = { id: 'shwimp', repo: 'shwimp-valley' }
await cut(shwimp, ['art/new/cover.png', 0.6, 0.13, 0.26], 'shwimp', 320, 1)
await sharp(`${out}/shwimp.webp`).resize(64).png().toFile('public/icon.png')

// The Lady, from her drawing, for her own sign and tab icon.
const lady = await sharp('public/lady/lady.svg', { density: 60 }).extract({ left: 208, top: 33, width: 942, height: 942 }).resize(320).toBuffer()
await sharp(lady).webp({ quality: 84 }).toFile('public/lady/badge.webp')
await sharp(lady).resize(64).png().toFile('public/lady/icon.png')

if (!process.exitCode) fs.writeFileSync(record, JSON.stringify(used, null, 1) + '\n')
fs.writeFileSync('src/data/blur.json', JSON.stringify(blur, null, 1) + '\n')
console.log(`${Object.keys(blur).length} pictures`)
