// Is the arcade up to date? Looks for new games, changed pictures, broken links and scoreboards that don't match, and prints what needs doing.
// With --issue it also keeps one GitHub issue saying the same thing, and closes it once all is well.
// GitHub runs that every week: see .github/workflows/check.yml.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import { everyGame, jams, notGames, withScores } from '../src/data/games.mjs'
import { service } from '../src/data/boards.mjs'
import { owner, site } from '../src/data/publishing.mjs'
import { get, rawFile, fingerprint } from './web.mjs'

const all = [...everyGame, ...jams]
const nameOf = (item) => item.title ?? item.name

/** Runs a few at a time and keeps the order. */
async function each(list, work) {
  const found = []
  const queue = [...list.entries()]
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let next; (next = queue.shift());) found[next[0]] = await work(next[1])
  }))
  return found.filter(Boolean)
}

async function newGames() {
  const known = new Set([...all.map((item) => item.repo), ...notGames])
  const headers = process.env.GH_TOKEN ? { authorization: `Bearer ${process.env.GH_TOKEN}` } : {}
  const repos = []
  for (let page = 1, more = true; more; page++) {
    const res = await get(`https://api.github.com/orgs/${owner}/repos?type=public&per_page=100&page=${page}`, { headers })
    if (!res?.ok) throw new Error(`GitHub wouldn't list the repositories: ${res?.status ?? 'no answer'}`)
    const some = await res.json()
    repos.push(...some)
    more = some.length === 100
  }
  return repos
    .filter((repo) => repo.has_pages && !repo.private && !repo.fork && !repo.archived && !known.has(repo.name))
    .map((repo) => `[${repo.name}](${site}/${repo.name}/), made on ${repo.created_at.slice(0, 10)}`)
}

const brokenLinks = () => each([...new Set(all.map((item) => item.url))], async (url) => {
  const res = await get(url)
  await res?.body?.cancel()
  if (res?.ok) return
  const names = all.filter((item) => item.url === url).map(nameOf).join(', ')
  return `${names}: ${url} ${res ? `gives a ${res.status} error` : 'didn’t answer'}`
})

function changedPictures() {
  const { files } = JSON.parse(fs.readFileSync(new URL('../src/data/art.json', import.meta.url)))
  const wanted = Map.groupBy(all.filter((item) => item.art !== 'shot'), (item) => `${item.repo}/${item.art[0]}`)
  return each([...wanted], async ([key, items]) => {
    const names = items.map(nameOf).join(', '), file = items[0].art[0]
    const res = await get(rawFile(items[0].repo, file))
    if (!res?.ok) return `${names}: \`${key}\` ${res ? 'has moved or gone' : 'didn’t answer'}`
    if (fingerprint(Buffer.from(await res.arrayBuffer())) === files[key]) return
    if (!file.endsWith('.svg')) return `${names}: \`${key}\``
    return `${names}: \`${key}\`. This one is drawn by hand, so save a new picture of it as ${items.map((item) => `\`art-source/${item.id}.webp\``).join(', ')} first`
  })
}

/** Boards that the score service doesn't have, or shows another way. */
const wrongBoards = () => each(withScores.flatMap(({ title, scores }) => Object.entries(scores.boards).map(([id, board]) => ({ title, game: scores.game, id, board }))), async ({ title, game, id, board }) => {
  const res = await get(`${service}/v1/boards/${game}/${id}?period=all&limit=1`)
  if (!res?.ok) return `${title}: \`${game}/${id}\` ${res ? `gives a ${res.status} error` : 'didn’t answer'}`
  const { board: real } = await res.json()
  const { format = 'points', better = format === 'time' ? 'low' : 'high', unit } = board
  const wrong = Object.entries({ format, better, unit }).filter(([key, value]) => real[key] !== value).map(([key]) => `\`${key}\` is \`${real[key]}\` there`)
  if (wrong.length) return `${title}: \`${game}/${id}\`, ${wrong.join(' and ')}`
})

const [added, broken, pictures, boards] = await Promise.all([newGames(), brokenLinks(), changedPictures(), wrongBoards()])
const part = (title, list, help) => (list.length ? `## ${title}\n\n${list.map((line) => `- ${line}`).join('\n')}\n\n${help}\n` : '')
const report = [
  part('Broken links', broken, 'If a game has moved, change its `path` in `src/data/games.mjs`.'),
  part('Scoreboards that don’t match', boards, 'Copy the board from `boards/` in shwimp-scores to `src/data/boards.mjs`.'),
  part('New games', added, 'To add one, give it an entry in `src/data/games.mjs`, then run `npm run art` and `npm run list`. If it isn’t a game, add its name to `notGames` in the same file.'),
  part('Changed pictures', pictures, 'Run `npm run art -- --fresh` and look at the new pictures in `public/art/`. A crop may need moving. If a file has moved, change the game’s `art` line first.')
].filter(Boolean).join('\n')

console.log(report || 'The arcade is up to date.')
if (process.argv.includes('--issue')) tell(report)

function tell(report) {
  const title = 'The arcade needs a look'
  const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8' })
  const body = report && `${report}\nOnce this is fixed and pushed, the issue closes by itself.`
  // `gh issue list --author` never finds a bot's issues, so look through them all. The newest comes first.
  const [open, ...extra] = JSON.parse(gh('issue', 'list', '--state', 'open', '--limit', '500', '--json', 'number,title,body,author')).filter((issue) => issue.title === title && issue.author.is_bot)
  if (!open) return body && gh('issue', 'create', '--title', title, '--body', body)
  const number = String(open.number)
  for (const issue of extra) gh('issue', 'close', String(issue.number), '--comment', `#${number} has the latest.`)
  if (!body) return gh('issue', 'close', number, '--comment', 'All fixed. The arcade is up to date.')
  const old = open.body.replaceAll('\r', '')
  if (old.trim() === body.trim()) return
  gh('issue', 'edit', number, '--body', body)
  // Changing the text tells nobody, so say so when there's something new.
  const fresh = report.split('\n').filter((line) => line.startsWith('- ') && !old.includes(line))
  if (fresh.length) gh('issue', 'comment', number, '--body', `New this time:\n\n${fresh.join('\n')}`)
}
