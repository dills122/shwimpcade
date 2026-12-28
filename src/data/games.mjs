// Every game the arcade lists. This is the one place to add, move or reword a game.
//
// path      where it lives under https://dills122.github.io/
// genre     the shelf it sits on; `also` puts it on more shelves
// phone     'yes' plays on a phone, 'sideways' plays on a phone turned sideways,
//           'no' was made for a keyboard and mouse
// art       [file in the game's repository, left, top, width] of a 4:3 crop, as fractions
//           of the picture. 'shot' means the picture was taken from the running game.
// boards    the game's scoreboards on scores.shwimp.dev, as [id, name], copied from boards/ in shwimp-scores
// note      anything a player needs to know to get started

export const genres = [
  { id: 'action', name: 'Action', title: 'Action games', blurb: 'Quick paws, short rounds and one more go.' },
  { id: 'sports', name: 'Racing', title: 'Racing & sports', blurb: 'Limos, coffins, boxing gloves and one inflatable fish.' },
  { id: 'puzzle', name: 'Puzzle', title: 'Puzzle games', blurb: 'Take your time. The toaster can wait.' },
  { id: 'adventure', name: 'Adventure', title: 'Adventure games', blurb: 'Heists, haunted houses and a fishing trip in the wallpaper.' },
  { id: 'comedy', name: 'Comedy', title: 'Comedy games', blurb: 'Short, silly and hard to explain afterwards.' },
  { id: 'strategy', name: 'Strategy', title: 'Strategy & building', blurb: 'Run a town, a fair or a boarding house. Try to keep it dry.' },
  { id: 'school', name: 'School', title: 'School games', blurb: 'For kids, and for anybody who misses the computer lab.' }
]

export const jams = [
  { id: 'one-more-turn', name: 'One More Turn', theme: 'Unintended Consequences', path: 'one-more-turn-game-jam/', art: ['docs/arcade.jpg', 0, 0, 0.91], added: '2026-12-27T19:12:44Z' },
  { id: 'floppy', name: 'Floppy Disk Jam', theme: 'The Other Side', path: 'floppy-disk-game-jam/', art: ['assets/portal.webp', 0.49, 0, 0.51], added: '2026-12-27T18:10:57Z' },
  { id: 'mayor', name: 'Shwimp for Mayor', theme: 'One election', path: 'shwimp-for-mayor-game-jam/', art: ['images/rally.webp', 0.12, 0, 0.75], added: '2026-12-27T17:12:20Z' },
  { id: '512', name: '512-Byte Jam', theme: 'The Middle', path: '512-byte-game-jam/game-jam/web/', art: 'shot', added: '2026-12-27T01:02:14Z' },
  { id: 'lunch', name: 'Lunch Break Jam', theme: 'Big genres, ten minutes', path: 'lunch-break-jam/', art: ['docs/images/cover.jpg', 0.46, 0.265, 0.49], added: '2026-12-26T22:47:11Z' },
  { id: 'boxing', name: 'Boxing Day Jam', theme: 'No theme at all', path: 'boxing-day-game-jam/', art: ['docs/images/cover.jpg', 0.27, 0.32, 0.45], added: '2026-12-26T21:13:06Z' }
]

export const playsOn = { yes: 'A computer, tablet or phone', sideways: 'A computer or tablet, or a phone turned sideways', no: 'A computer' }

// Groups shown together on a genre page. Jams make groups too.
export const series = [
  { id: 'job', name: 'Shwimp gets a job' },
  { id: 'capers', name: 'Capers with Catherine & Serena' }
]

const solo = [
  { id: 'the-ninth-life', title: 'The Ninth Life', pitch: 'Four cat heists in Port Marzipan, with a dessert trolley for a getaway car.', genre: 'adventure', series: 'capers', phone: 'sideways', controls: 'Tap or click, or WASD to walk, 1–3 to switch cats and Space', added: '2026-12-27T15:55:53Z', art: ['art/cover.webp', 0.32, 0.03, 0.66], hero: ['art/cover.webp', 0, 0, 1] },
  { id: 'midnight-zoomies', title: 'Shwimp’s Midnight Zoomies', pitch: 'Ride an office chair through a closed mall and knock down towers of tuna.', genre: 'action', series: 'job', phone: 'sideways', boards: [['classic', 'Classic'], ['cart-attack', 'Cart Attack'], ['soda-slide', 'Soda Slide'], ['pinball-panic', 'Pinball Panic']], controls: 'Click, tap or drag to steer, or arrow keys or WASD', added: '2026-12-26T23:24:48Z', art: ['docs/arcade.png', 0.12, 0.1, 0.78] },
  { id: 'pulse-drive', title: 'Pulse Drive', pitch: 'A space shooter that runs on the beat. Tap in time for a bigger blast.', genre: 'action', phone: 'yes', boards: [['score', 'High score']], controls: 'WASD and mouse, touch sticks or a controller', added: '2026-12-26T06:21:42Z', art: ['docs/gameplay.png', 0.2, 0.1, 0.7] },
  { id: 'shwimps-snow-taxi', title: 'Shwimp’s Snow Taxi', pitch: 'Pull eight cats home in one long train of sleighs. Mind the snowballs.', genre: 'action', series: 'job', phone: 'yes', boards: [['coins', 'Coins'], ['time', 'Fastest ride']], controls: 'WASD or arrows, Space to dash, or tap where to go', added: '2026-12-26T02:27:13Z', art: ['docs/gameplay.png', 0.16, 0.1, 0.68] },
  { id: 'shwimps-midnight-bakery', title: 'Shwimp’s Midnight Bakery', pitch: 'Dash trays of warm pastries to a village of hungry cats.', genre: 'action', series: 'job', phone: 'yes', boards: [['cozy', 'Cozy shift'], ['rush', 'Late rush']], controls: 'WASD or arrows, Space to dash, or tap where to go', added: '2026-12-26T03:14:09Z', art: ['docs/gameplay.png', 0.19, 0.08, 0.62] },
  { id: 'shwimps-moving-company', title: 'Shwimp’s Moving Company', pitch: 'Pivot a sofa through five houses, or smash the lot on Demolition Day.', genre: 'action', also: ['puzzle'], series: 'job', phone: 'sideways', boards: [['bungalow', 'Biscuit’s Bungalow'], ['loft', 'Mochi’s Seaside Loft'], ['estate', 'Reginald’s Estate'], ['arcade', 'Beans’ Arcade'], ['observatory', 'Void’s Observatory']], controls: 'WASD or arrows, Space to grab, Q and E to pivot, or drag', added: '2026-12-26T04:18:27Z', art: ['docs/gameplay.png', 0.04, 0.09, 0.78] },
  { id: 'shwimps-fix-it-shop', title: 'Shwimp’s Fix-It Shop', pitch: 'Six broken machines and a confetti cannon that won’t stop quacking.', genre: 'puzzle', also: ['school'], series: 'job', phone: 'sideways', controls: 'Click, tap or drag. Keyboard works too', added: '2026-12-26T05:46:30Z', art: ['docs/gameplay.png', 0.05, 0, 0.9] },
  { id: 'shwimps-thinking-town', title: 'Shwimp’s Thinking Town', pitch: 'Fifty puzzles in four neighborhoods, from cookie patterns to a lost duck.', genre: 'school', series: 'job', phone: 'sideways', controls: 'Click or tap. Keyboard works too', added: '2026-12-26T17:38:57Z', art: ['docs/gameplay.png', 0, 0, 1] },
  { id: 'operation-noodle', title: 'Operation Noodle', pitch: 'Three spy cases for kids, in Budapest, Vienna and Venice.', genre: 'adventure', also: ['school'], series: 'capers', phone: 'sideways', controls: 'Click or tap. Keyboard works too', added: '2026-12-26T21:20:50Z', art: ['docs/vienna.png', 0, 0, 1] },
  { id: 'shwimp-valley', title: 'Shwimp Valley', pitch: 'She ate the whole Christmas feast. You have a week to refill the barrel.', genre: 'strategy', phone: 'yes', controls: 'Click or tap where to go, or use the keyboard', added: '2026-12-26T03:04:49Z', art: ['art/new/cover.png', 0.3, 0, 0.7] },
  { id: 'nothing-there', title: 'Nothing There', pitch: 'Cats stare at empty corners. This is what Shwimp is looking at.', genre: 'adventure', also: ['comedy'], phone: 'yes', controls: 'Arrows or A and D, hold Space to stare, E to paw', added: '2026-12-26T06:34:55Z', art: ['docs/images/cover.jpg', 0.46, 0.1, 0.52] },
  { id: 'the-great-indoors', title: 'The Great Indoors', pitch: 'Go fishing in Granddad’s wallpaper. Something in there is biting.', genre: 'adventure', phone: 'sideways', controls: 'Click or tap, then hold and release to reel', added: '2026-12-27T02:14:43Z', art: ['docs/parlor.jpg', 0, 0, 0.75] },
  { id: 'wrenlight', title: 'Wrenlight', pitch: 'They caught the king of all birds, and the sun forgot to rise. Take a quill.', genre: 'adventure', phone: 'no', controls: 'WASD or arrows, Shift to dash, mouse to steer the wren', added: '2026-12-26T23:00:17Z', art: ['docs/images/title.jpg', 0.47, 0.28, 0.53] },
  { id: 'frostwick', title: 'Frostwick: The Longest Night', pitch: 'A role-playing quest in a snowbound village. Go and see Elder Bryn first.', genre: 'adventure', phone: 'yes', controls: 'Click or tap to walk, drag to look around', added: '2026-12-26T22:04:30Z', path: 'frostwick-play/', art: 'shot' },
  { id: 'please-hold-for-the-moon', title: 'Please Hold for the Moon', pitch: 'Work the night switchboard for a city of sleeping people.', genre: 'puzzle', also: ['adventure'], phone: 'sideways', controls: 'Click or tap, or 1–5, F and Enter', added: '2026-12-27T00:07:38Z', art: ['docs/the-lodger.png', 0.02, 0.02, 0.86] },
  { id: 'sketchy', title: 'Sketchy', pitch: 'You saw the thief. The police artist draws exactly what you say.', genre: 'comedy', phone: 'sideways', controls: 'Click or tap. Number keys and Enter work too', added: '2026-12-26T22:07:06Z', art: ['public/cover.jpg', 0.41, 0.18, 0.59] },
  { id: 'emotional-baggage', title: 'Emotional Baggage', pitch: 'Airport security, but the bags are full of feelings.', genre: 'comedy', phone: 'yes', controls: 'Click or tap', added: '2026-12-26T19:24:28Z', art: ['docs/images/cover.jpg', 0.3, 0, 0.7] },
  { id: 'uninstall-wizard', title: 'Uninstall Wizard', pitch: 'The uninstall wizard is a real wizard, and he isn’t leaving.', genre: 'comedy', phone: 'yes', controls: 'Click or tap', added: '2026-12-26T17:11:24Z', art: ['docs/images/cover.jpg', 0.2, 0.04, 0.66] },
  { id: 'take-it-from-the-end', title: 'Take It From the End', pitch: 'Cast a musical backwards. Whoever’s in your spotlight has to sing.', genre: 'comedy', phone: 'yes', controls: 'Mouse, finger or arrow keys', added: '2026-12-27T16:57:57Z', art: ['docs/images/cover.jpg', 0.15, 0, 0.7] },
  { id: 'violet-computer-lab', title: 'Violet Computer Lab', pitch: 'It’s January 2004. Ms. Reed left four jobs, and the arcade is one click away.', genre: 'school', phone: 'no', controls: 'Mouse and keyboard', added: '2026-12-26T06:58:13Z', path: 'successmaker-computer-lab/', art: 'shot' }
]

const inJam = (jam, base, list) => {
  const { added } = jams.find((j) => j.id === jam)
  return list.map((g) => ({ added, jam, ...g, path: base + g.path }))
}

const together = [
  ...inJam('one-more-turn', 'one-more-turn-game-jam/games/', [
    { id: 'hold-paws', title: 'Hold Paws!', pitch: 'Steer lost ducklings home with a chain of otters.', genre: 'puzzle', also: ['action'], phone: 'no', controls: 'Mouse, or arrows and Shift', path: 'Skipper/', art: ['site/art/Skipper.webp', 0, 0.12, 1] },
    { id: 'going-going-goblin', title: 'Going, Going, Goblin!', pitch: 'Auction off a wizard’s things. Each one starts working once it’s sold.', genre: 'strategy', phone: 'no', controls: 'Mouse, or 1–4 and Space', path: 'Copper/', art: ['site/art/Copper.webp', 0, 0.12, 1] },
    { id: 'pocket-taffy', title: 'Pocket Taffy', pitch: 'Candy billiards. Every shot leaves gum you can pluck for a free one.', genre: 'puzzle', also: ['sports'], phone: 'no', controls: 'Mouse: pull back and let go', path: 'Gumball/', art: ['site/art/Gumball.webp', 0, 0.18, 1] },
    { id: 'the-last-edition', title: 'The Last Edition', pitch: 'Swap words in the headlines to get everyone off a sinking island.', genre: 'puzzle', also: ['strategy'], phone: 'no', controls: 'Click or drag words, Enter to print', path: 'Lantern/', art: ['site/art/Lantern.webp', 0, 0.3, 1] },
    { id: 'snip-shop', title: 'Snip Shop', pitch: 'Cut bouquets from one magic plant. What grows back is up to you.', genre: 'puzzle', phone: 'no', controls: 'Click flowers to swap, A–F to cut', path: 'Orchid/', art: ['site/art/Orchid.webp', 0, 0.2, 1] }
  ]),
  ...inJam('floppy', 'floppy-disk-game-jam/games/', [
    { id: 'backstitch', title: 'Backstitch', pitch: 'Sew bridges for mice on the front, and traps for bugs on the back.', genre: 'puzzle', phone: 'no', controls: 'Mouse and keyboard', path: 'Halftone/', art: ['games/Halftone/cover.svg', 0.1, 0.24, 0.8] },
    { id: 'ding-and-dent', title: 'Ding & Dent', pitch: 'Tilt a tin lid to park two ladybugs. Every dent is a hill on the other side.', genre: 'puzzle', phone: 'no', controls: 'Mouse and keyboard', path: 'Apricot/', art: ['games/Apricot/cover.svg', 0.05, 0.36, 0.9] },
    { id: 'thar-she-blows-back', title: 'Thar She Blows Back!', pitch: 'You’re the whale. Swing the ships around by their own harpoon lines.', genre: 'action', phone: 'no', controls: 'Mouse and keyboard', path: 'Spindle/', art: ['games/Spindle/cover.svg', 0.06, 0.34, 0.88] },
    { id: 'six-feet-downhill', title: 'Six Feet Downhill', pitch: 'Roll your bones to steer a runaway coffin to the last ferry.', genre: 'sports', phone: 'no', controls: 'Mouse and keyboard', path: 'Lobster/', art: ['games/Lobster/cover.svg', 0.05, 0.36, 0.9] },
    { id: 'the-away-end', title: 'The Away End', pitch: 'Conduct a stadium crowd to blow a giant fish into the goal.', genre: 'sports', phone: 'no', controls: 'Mouse and keyboard', path: 'Nightjar/', art: ['games/Nightjar/cover.svg', 0.05, 0.36, 0.9] },
    { id: 'buttonhook', title: 'Buttonhook', pitch: 'Coach a boxer with secret signals, then change what they mean.', genre: 'sports', also: ['strategy'], phone: 'no', controls: 'Mouse and keyboard', path: 'Button/', art: ['games/Button/cover.svg', 0.04, 0.27, 0.92] },
    { id: 'the-drachma-drop', title: 'The Drachma Drop', pitch: 'Skip a coin across Poseidon’s party barge and into the cup.', genre: 'sports', phone: 'no', controls: 'Mouse and keyboard', path: 'Kestrel/', art: ['games/Kestrel/cover.svg', 0, 0.06, 1] },
    { id: 'please-remain-on-the-air', title: 'Please Remain on the Air', pitch: 'Keep the trains moving by radio while you call a giant salamander home.', genre: 'strategy', phone: 'no', controls: 'Mouse and keyboard', path: 'Marble/', art: ['games/Marble/cover.svg', 0.04, 0.32, 0.92] }
  ]),
  ...inJam('mayor', 'shwimp-for-mayor-game-jam/games/', [
    { id: 'wide-appeal', title: 'Wide Appeal', pitch: 'Stretch a limo sideways to scoop up votes. Fold it before you hit a sign.', genre: 'sports', also: ['action'], phone: 'sideways', controls: 'Arrows to steer, hold Space to stretch', path: 'Velvet/', art: ['images/Velvet.webp', 0.12, 0, 0.75] },
    { id: 'shove-city', title: 'Shove City!', pitch: 'Every building is on wheels. Slide whole streets around before the tide comes in.', genre: 'puzzle', also: ['strategy'], phone: 'sideways', controls: 'Click the yellow arrows, Z to undo', path: 'Tuba/', art: ['images/Tuba.webp', 0.09, 0.06, 0.62] },
    { id: 'one-adult', title: 'One (1) Adult', pitch: 'Three cats in one coat race a dog to City Hall.', genre: 'sports', phone: 'sideways', controls: 'Right arrow to run, Space to launch, Down to duck', path: 'Toaster/', art: ['images/Toaster.webp', 0, 0.09, 0.62] },
    { id: 'bait-and-ballot', title: 'Bait & Ballot', pitch: 'Fish can vote, so Shwimp rented a crane.', genre: 'action', phone: 'sideways', controls: 'Hold Space to dive, arrows to steer, or drag', path: 'Wildcard/', art: ['images/Wildcard.webp', 0.08, 0.08, 0.66] },
    { id: 'act-casual-shwimp', title: 'Act Casual, Shwimp!', pitch: 'Win over the party with stolen fish. Don’t get photographed on all fours.', genre: 'action', phone: 'no', controls: 'WASD, hold Space to pitch, hold Shift to raid', path: 'Marmalade/', art: ['images/Marmalade.webp', 0.35, 0.18, 0.5] },
    { id: 'shwimps-swing-vote', title: 'Shwimp’s Swing Vote!', pitch: 'Lead a conga line of voters down the pier and steal Walter’s.', genre: 'action', phone: 'sideways', controls: 'WASD to steer, Space to swing', path: 'Pickle/', art: ['images/Pickle.webp', 0.2, 0.12, 0.6] },
    { id: 'pier-pressure', title: 'Pier Pressure!', pitch: 'Settle the debate with a giant tuna. Three dunks wins.', genre: 'action', phone: 'sideways', controls: 'WASD, hold Space to spin, Shift to dash', path: 'Sardine/', art: ['images/Sardine.webp', 0.28, 0.16, 0.5] }
  ]),
  ...inJam('512', '512-byte-game-jam/', [
    { id: 'meet-me-halfway', title: 'Meet Me Halfway', pitch: 'Red hunts you, and gold floats halfway between. Swing gold into the ring.', genre: 'action', phone: 'yes', controls: 'Arrow keys, or the buttons on screen', note: 'Three games share this page. Pick the Meet Me Halfway disk.', path: 'game-jam/web/', art: 'shot' },
    { id: 'halfway', title: 'Halfway', pitch: 'Every hop takes you half the way to a wall. Land on the gem.', genre: 'puzzle', phone: 'yes', controls: 'Arrow keys, or the buttons on screen', note: 'Three games share this page. Pick the Halfway disk.', path: 'game-jam/web/', art: 'shot' },
    { id: 'mind-the-gap', title: 'Mind the Gap', pitch: 'Two trains, one dark tunnel, one button. Brake late.', genre: 'action', phone: 'yes', controls: 'Space, or the button on screen', note: 'Three games share this page. Pick the Mind the Gap disk.', path: 'game-jam/web/', art: 'shot' },
    { id: 'core-dump', title: 'Core Dump', pitch: 'Turn a shield to keep errors away from the core.', genre: 'action', phone: 'yes', controls: 'Arrow keys, or the buttons on screen', path: 'core-dump/web/', art: 'shot' }
  ]),
  ...inJam('lunch', 'lunch-break-jam/', [
    { id: 'frost-fair', title: 'Frost Fair', pitch: 'Run a fair on a frozen river. Crowds bring gold, and the ice is thin.', genre: 'strategy', phone: 'no', controls: 'Mouse and keyboard', path: 'frost-fair/', art: ['docs/images/frost-fair.jpg', 0, 0.12, 0.72] },
    { id: 'thin-walls', title: 'Thin Walls', pitch: 'Get a noisy boarding house to sleep by six, or get everyone singing.', genre: 'strategy', phone: 'no', controls: 'Mouse and keyboard', path: 'thin-walls/', art: ['docs/images/thin-walls.jpg', 0.03, 0.08, 0.68] },
    { id: 'parasol', title: 'Parasol', pitch: 'Half the town lives by sun and half by shade, and every roof moves the line.', genre: 'strategy', phone: 'no', controls: 'Mouse and keyboard', path: 'parasol/', art: ['docs/images/parasol.jpg', 0.24, 0.1, 0.56] },
    { id: 'the-crease', title: 'The Crease', pitch: 'Draw one border twice, for two touchy crowns. The maps needn’t agree.', genre: 'strategy', phone: 'no', controls: 'Mouse and keyboard', path: 'the-crease/', art: ['docs/images/the-crease.jpg', 0.18, 0.12, 0.62] },
    { id: 'slack-water', title: 'Slack Water', pitch: 'Build a town that’s dry at low tide and underwater by supper.', genre: 'strategy', phone: 'no', controls: 'Mouse and keyboard', path: 'slack-water/', art: ['docs/images/slack-water.jpg', 0, 0.1, 0.66] }
  ]),
  ...inJam('boxing', 'boxing-day-game-jam/', [
    { id: 'coconuts-for-horses', title: 'Coconuts for Horses', pitch: 'Make the noises for silent films with a table of junk.', genre: 'comedy', phone: 'no', controls: 'Mouse and keyboard', path: 'coconuts-for-horses/', art: ['docs/images/coconuts-for-horses.jpg', 0.1, 0, 0.8] },
    { id: 'wave-goodbye', title: 'Wave Goodbye', pitch: 'You’re a wave. Pick up whoever’s lost at sea and choose where to put them.', genre: 'adventure', also: ['comedy'], phone: 'no', controls: 'Mouse and keyboard', path: 'wave-goodbye/', art: ['docs/images/wave-goodbye.jpg', 0.1, 0.06, 0.8] },
    { id: 'grave-misunderstanding', title: 'Grave Misunderstanding', pitch: 'Bury people with their things. In 3,000 years, a museum gets it all wrong.', genre: 'comedy', phone: 'no', controls: 'Mouse and keyboard', path: 'grave-misunderstanding/', art: ['docs/images/grave-misunderstanding.jpg', 0, 0, 0.8] },
    { id: 'acting-moon', title: 'Acting Moon', pitch: 'You’re the temp covering for the Moon. Mind the tides.', genre: 'puzzle', phone: 'no', controls: 'Mouse and keyboard', path: 'acting-moon/', art: ['docs/images/acting-moon.jpg', 0.3, 0.1, 0.64] }
  ])
]

const home = 'https://dills122.github.io/'
const finish = (item) => {
  const path = item.path ?? item.id + '/'
  return { ...item, path, url: home + path, repo: path.split('/')[0] }
}

// Scary games, which are only on the Lady's side.
const late = [
  { id: 'may-i-be-excused', title: 'May I Be Excused?', pitch: 'Cut yourself free under the supper table, and only while the cutlery is loud.', genre: 'adventure', phone: 'yes', controls: 'Mouse and Space, or touch', added: '2026-12-27T00:53:23Z', art: ['docs/images/cover.jpg', 0.18, 0, 0.7] },
  { id: 'there-there', title: 'There, There', pitch: 'It’s 3:07 and she’s awake. Go down the hall, settle her, and go back to bed.', genre: 'adventure', phone: 'yes', controls: 'WASD and mouse, or touch. Hold Space to close your eyes', added: '2026-12-27T23:14:44Z', art: ['docs/images/cover.jpg', 0.3, 0, 0.7] }
]

export const games = [...solo, ...together].map(finish)
export const everyGame = [...games, ...late.map(finish)]
for (const jam of jams) Object.assign(jam, finish(jam), { games: games.filter((g) => g.jam === jam.id) })

// Top picks. The first one gets the big window.
export const picks = ['the-ninth-life', 'midnight-zoomies', 'frost-fair', 'pulse-drive', 'shwimps-fix-it-shop', 'the-great-indoors', 'wide-appeal']

// Other things published under the same account, so that `npm run check` doesn't take them for new games.
export const notGames = [
  'shwimpcade', 'tiny-tongues', 'playroom', 'wtls-lab', 'formly-contract', 'sandtable', 'dev-landing', 'corp-marketing', 'trove', 'kyn',
  'wap-labs', 'collatix', 'footy-data-kit', 'footy-stats', 'reef', 'session-chat', 'MTG-Card-Analyzer', 'Blog'
]

export const byId = Object.fromEntries(everyGame.map((g) => [g.id, g]))
export const inGenre = (id) => games.filter((g) => g.genre === id || g.also?.includes(id))

const groupOf = (g) => g.series ?? g.jam
export const groupName = (id) => (series.find((s) => s.id === id) ?? jams.find((j) => j.id === id))?.name

/** Four games to try after this one: the next ones in its series or jam, then others of its genre. */
export function related(game) {
  const after = (list) => {
    const at = list.indexOf(game)
    return [...list.slice(at + 1), ...list.slice(0, at)]
  }
  const group = groupOf(game) ? after(games.filter((g) => groupOf(g) === groupOf(game))) : []
  return [...new Set([...group.slice(0, 3), ...after(inGenre(game.genre)), ...group])].slice(0, 4)
}

/** The games on one shelf, with related ones together. Lone games share a group at the end. */
export function grouped(list) {
  const groups = new Map()
  for (const g of list) {
    const id = groupOf(g)
    if (id) groups.set(id, [...(groups.get(id) ?? []), g])
  }
  const sets = [...groups].filter(([, items]) => items.length > 1).map(([id, items]) => ({ id, name: groupName(id), games: items }))
  const used = new Set(sets.flatMap((s) => s.games))
  const rest = list.filter((g) => !used.has(g))
  return rest.length ? [...sets, { id: 'rest', name: sets.length ? 'And more' : '', games: rest }] : sets
}

// The Lady's Hour. Each room is a game, and the later it is, the scarier it gets. That order comes from
// playing them. A game listed here that isn't in `late` above is on both sides of the arcade.
//
// at        minutes past midnight
// says      the Lady's opinion
// scares    what a parent would want to know about, then `has`, what else is in it
// age       a suggestion, for the two that are properly frightening
// softer    where to find the game's own setting for softer scares, and what it leaves in
export const rooms = [
  { id: 'the-great-indoors', at: 5, room: 'The parlor', tab: 'Parlor', says: 'There are fish in the wallpaper. I had it put up by professionals.', has: ['Strange fish', 'Odd visitors'] },
  { id: 'nothing-there', at: 15, room: 'The front hall', tab: 'Front hall', says: 'There are three ghosts in the house. One of them is holding the elevator. Do say thank you.', has: ['Friendly ghosts'] },
  { id: 'please-hold-for-the-moon', at: 25, room: 'The telephone room', tab: 'Telephone', says: 'Nine callers tonight. The telephone exchange would rather you stayed.', has: ['Odd callers', 'Loose teeth', 'Somebody with no face'] },
  { id: 'there-there', at: 45, room: 'The upstairs hallway', tab: 'Upstairs', says: 'She’s awake again. Go down the hall and settle her. It is always the same hall.', scares: ['Jump scares', 'Screaming'], has: ['Darkness', 'Crying'], age: '12 and up', softer: 'Tick “Softer scares, no flashing” in the game’s options. It’s still dark, and still sad.' },
  { id: 'may-i-be-excused', at: 55, room: 'The dining room', tab: 'Dining room', says: 'Supper is at eight. They have set a place for you. They have also set some straps.', scares: ['Jump scares', 'Flashing light', 'Body horror'], has: ['Being tied up', 'Darkness'], age: '13 and up', softer: 'Tick “Softer scares, no flashing” on the game’s first screen. The lightning gets dimmer, but it doesn’t stop.' }
].map((room) => ({ ...byId[room.id], scares: [], ...room, time: `12:${String(room.at).padStart(2, '0')}` }))
