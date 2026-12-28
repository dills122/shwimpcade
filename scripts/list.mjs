// Write docs/games.md, the readable version of src/data/games.mjs. Run `npm run list`.
import fs from 'node:fs'
import { games, genres, jams, picks, byId, rooms } from '../src/data/games.mjs'
const phone = { yes: 'Yes', sideways: 'Sideways', no: 'Computer is best' }
const genre = (id) => genres.find((g) => g.id === id).name
const row = (g) => `| [${g.title}](${g.url}) | ${g.pitch} | ${[g.genre, ...(g.also ?? [])].map(genre).join(', ')} | ${g.controls} | ${phone[g.phone]} |`
const table = (list) => ['| Game | Pitch | Genre | Controls | Phone |', '| --- | --- | --- | --- | --- |', ...list.map(row)].join('\n')
const count = (key) => games.filter((g) => g.phone === key).length
fs.mkdirSync('docs', { recursive: true })
fs.writeFileSync('docs/games.md', `# The game list

Made from \`src/data/games.mjs\` by \`npm run list\`. Change that file, not this one.

${games.length} games: ${games.filter((g) => !g.jam).length} on their own and ${games.filter((g) => g.jam).length} in ${jams.length} jams.
${count('yes')} play on a phone, ${count('sideways')} play on a phone turned sideways, and ${count('no')} are best on a computer.

Top picks: ${picks.map((id) => byId[id].title).join(', ')}.

Public scoreboards: ${games.filter((g) => g.boards).map((g) => g.title).join(', ')}.

## On their own

${table(games.filter((g) => !g.jam))}

## The Lady's Hour

The scary side of the arcade, from the least scary to the most. Some of these are on both sides.

| Time | Game | Room | What's in it | Best for |
| --- | --- | --- | --- | --- |
${rooms.map((r) => `| ${r.time} | [${r.title}](${r.url}) | ${r.room} | ${[...r.scares, ...r.has].join(', ')} | ${r.age ?? 'Older kids'} |`).join('\n')}

${jams.map((j) => `## ${j.name}\n\nTheme: ${j.theme}. [Jam page](${j.url})\n\n${table(j.games)}`).join('\n\n')}
`)
