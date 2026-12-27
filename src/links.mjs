export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/')
export const playPage = (game) => `${base}play/${game.id}/`
export const jamPage = (jam) => `${base}jams/${jam.id}/`
export const genrePage = (genre) => `${base}${genre.id}/`
