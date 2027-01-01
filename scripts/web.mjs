import { createHash } from 'node:crypto'
import { owner } from '../src/data/publishing.mjs'

/** Fetch something, giving a slow or busy site three chances. Answers null if it never answers at all. */
export async function get(url, options) {
  for (const wait of [0, 3000, 10_000]) {
    await new Promise((done) => setTimeout(done, wait))
    const res = await fetch(url, { signal: AbortSignal.timeout(30_000), ...options }).catch(() => null)
    if (res && res.status < 500 && res.status !== 429) return res
  }
  return null
}

/** Where a game keeps one of its files. */
export const rawFile = (repo, file) => `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/${file}`

/** A short fingerprint, to tell whether a picture has changed. */
export const fingerprint = (bytes) => createHash('sha256').update(bytes).digest('hex').slice(0, 16)
