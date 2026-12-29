export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/')
export const playPage = (game) => `${base}play/${game.id}/`
export const jamPage = (jam) => `${base}jams/${jam.id}/`
export const scoresPage = `${base}high-scores/`
export const genrePage = (genre) => `${base}${genre.id}/`

// The Lady's side. This is the one line to change if it moves to an address of its own, like
// https://lady.example.com/. Everything that crosses between the sides uses these. See the README.
export const ladysHome = `${base}ladys-hour/`
export const roomPage = (room) => `${ladysHome}${room.id}/`

const site = import.meta.env.SITE
export const ladysOrigin = new URL(ladysHome, site).origin
/** An arcade address as the Lady's pages should write it: in full once she has moved out. */
export const downstairs = (path) => (ladysOrigin === new URL(site).origin ? path : new URL(path, site).href)
