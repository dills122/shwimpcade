// The games that keep high scores, in the order the arcade shows them. The first six are on the front page.
//
// Each list of boards is copied from boards/ in https://github.com/dills122/shwimp-scores. Only the names may differ.
// `npm run check` says so when the two don't match any more.
//
// game      the game's id on the score service, if the arcade calls it something else
// boards    as Scorecade takes them: https://github.com/dills122/scorecade/blob/main/docs/reference.md#boards

export const service = 'https://scores.shwimp.dev'

const time = (name) => ({ name, format: 'time' })
const cash = (name) => ({ name, format: 'cash' })
const count = (name, unit) => ({ name, format: 'count', unit })
const points = (name) => ({ name })

export const scored = {
  'pulse-drive': { boards: { score: points('High score') } },
  'shwimps-snow-taxi': { boards: { coins: points('Coins'), time: time('Fastest ride') } },
  'one-adult': { game: 'shwimp-one-adult', boards: { day: time('Day race'), night: time('Night race') } },
  'bait-and-ballot': { game: 'shwimp-bait-and-ballot', boards: { votes: points('Most votes') } },
  'shwimps-midnight-bakery': { boards: { cozy: points('Cozy shift'), rush: points('Late rush') } },
  'act-casual-shwimp': { game: 'shwimp-act-casual', boards: { day: points('Day shift'), night: points('Night shift') } },
  'the-ninth-life': {
    game: 'dills122-the-ninth-life',
    boards: { hotel: points('Grand Marigold Hotel'), aquarium: points('Aquarium'), rail: points('Midnight Express'), opera: points('Royal Opera') }
  },
  'midnight-zoomies': {
    boards: { classic: points('Classic'), 'cart-attack': points('Cart Attack'), 'soda-slide': points('Soda Slide'), 'pinball-panic': points('Pinball Panic') }
  },
  'wide-appeal': { game: 'shwimp-wide-appeal', boards: { votes: points('Top candidates') } },
  'shwimps-swing-vote': { game: 'shwimp-swing-vote', boards: { normal: points('Normal'), expert: points('Expert') } },
  'shove-city': { game: 'shwimp-shove-city', boards: { votes: points('Most votes') } },
  'shwimps-moving-company': {
    boards: {
      bungalow: cash('Biscuit’s Bungalow'), loft: cash('Mochi’s Seaside Loft'), estate: cash('Reginald’s Estate'),
      arcade: cash('Beans’ Arcade'), observatory: cash('Void’s Observatory')
    }
  },
  'the-great-indoors': { game: 'dills122-great-indoors', boards: { longest: count('Longest fish', 'cm') } },
  'slack-water': { game: 'dills122-slack-water', boards: { town: count('Townsfolk', 'townsfolk'), sea: count('Seafolk', 'seafolk') } },
  'violet-computer-lab': { game: 'violet-orbit-pop', boards: { score: points('Orbit Pop') } }
}

/** What Scorecade needs to know about a game. */
export const setup = (id) => ({
  game: id,
  ...scored[id],
  url: service,
  savedAs: 'shwimp-scores:v1', // the name every game here uses, so the arcade knows who is playing
  text: { offline: 'Scores are napping. Try again later.' }
})
