# High scores

A way to see who is on top of every game without playing it, and a reason to try.

## What it has to do

- Show all 15 games that keep scores on one page, each with its picture, who is on top and a way to play.
- Open any game's whole board there: today, this week and all time.
- Put a board under every one of those games, not only the first five.
- Show who to beat on the front page.
- Look inviting while most boards are still empty.
- Leave the arcade as it is when the score service is slow, down or blocked.

It must not make a player, or let anybody post a score.

## Approaches

1. **A page with the games on the left and one board beside them (chosen).** Everything can be compared at a glance, and it needs one request per game. On a phone the board opens over the list.
2. **All 15 boards at once.** Nothing to click, but 150 rows, most of them empty today.
3. **One list of the newest scores from every game.** Livelier, but the service can't answer that yet, and points in one game mean nothing next to seconds in another.

## How it works

| Part | What it does |
| --- | --- |
| `src/data/boards.mjs` | Every game's boards, and the order of the games. `npm run check` compares them with the service |
| `src/components/Scores.astro` | Loads Scorecade and sets up the games of a page, before their boards are drawn |
| `src/components/Board.astro` | One game's board, with a menu if it has several |
| `src/components/Leader.astro` | One line: who is on top, and with what score |
| `src/pages/high-scores.astro` | The page, at `/shwimpcade/high-scores/` |

- The address says which game is open, such as `#pulse-drive`, so a board can be linked to. On a phone, Back closes it.
- A game with several boards starts on the one its leader is from, so it never opens on an empty board when there are scores.
- Leaders are asked for when they are about to be seen, and kept for two minutes per tab. The service allows 100,000 requests a day in all.
- Lines and boards take their full height from the start, so nothing moves when the scores arrive.
- The address of the service is fixed in the code. `npm run preview` passes requests on, and only for reading.
