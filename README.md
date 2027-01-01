# Shwimpcade

An arcade of 53 free browser games, many of them starring a cat named Shwimp. After dark, the other cat takes over: turn the lights off at the bottom of the front page to find [The Lady’s Hour](#the-ladys-hour), with five scary games for older kids.

**[Play at baby-grand-amusements.github.io/shwimpcade](https://baby-grand-amusements.github.io/shwimpcade/)**

## Run it here

```bash
npm install
npm run preview
```

Then open http://localhost:5210/shwimpcade/. This shows the finished site, with the games coming through from the web.

While changing things, use `npm run dev` instead. It updates as you save.

The arcade's own pages show the real scores in `npm run preview`, but can't change them. They say “Scores are napping” in `npm run dev`, and inside games in both, because the score service only talks to the real site.

## Change it

| To do this | Do this |
| --- | --- |
| Add, move or reword a game | Edit `src/data/games.mjs`, then run `npm run art` and `npm run list` |
| Change the top picks | Edit `picks` in `src/data/games.mjs`. The first one gets the big window, and needs a `hero` picture |
| Give a game a scoreboard | Add its boards in `src/data/boards.mjs`, then run `npm run list`. The game itself has to post scores first |
| Update the scoreboards | `npm install --save-exact scorecade@latest` |
| Change a picture's crop | Edit the game's `art` line, then run `npm run art` |
| Fetch a game's picture again after it changed | Run `npm run art -- --fresh` |
| Change what’s in The Lady’s Hour | Edit `rooms` in `src/data/games.mjs`. A game that should only be there goes in `late`, in the same file |
| Change the address | Edit `owner` in `src/data/publishing.mjs` and `base` in `astro.config.mjs` |

`npm run build` writes the finished site to `dist/`. It's plain files, so any web host will do.

[The full game list](docs/games.md) has every game with its controls and whether it plays on a phone.

## How it works

- Every game has a page. Play puts the game in the cabinet on that page. On a phone it opens the game's own page instead, so it gets the whole screen.
- Search is on the page that lists every game. It runs in the browser, with no server.
- The site and the games share one address, so saves and player names carry over between them.
- The games aren't copied here. The arcade opens each one from its own address, so an update to a game shows up by itself, usually within ten minutes.
- What does live here is each game's title, description and picture. Those change only when somebody changes them here.

## The Lady’s Hour

Catherine, the Lady, runs the late side. It’s the same arcade with the same Playroom parts, and shares its frame, pictures and player, so a fix to one side reaches both.

- Each game is a room in her house. The later the time on the door, the scarier the game. That order comes from playing them, so play a game before giving it a time.
- The way in is a lamp under the footer of the front page. It asks whether you’re sure every time, and so does a direct link to any of her pages. The answer is kept in that browser tab until it closes or the lights go back on. Nobody is asked how old they are.
- Jump scares, flashing and anything else a parent would want to know about are listed on each room, before the game starts.
- Her styles are in `src/styles/lady.css`, her layout is `src/layouts/LadysHour.astro`, and `src/components/Lights.astro` does the crossing over.

### Giving her an address of her own

Her side can move to something like `lady.example.com` later. The two sides only find each other through `src/links.mjs`, and neither relies on the other’s saved data.

1. Set `ladysHome` in `src/links.mjs` to the new address, ending in a slash.
2. Point the new address at the same built site, with its front door at `ladys-hour/`. Pictures and styles keep the paths they have now.
3. If one of her games ever has a scoreboard, the score service has to be told about the new address first.

Browsers keep saves separately for each address, so games played inside her pages would start fresh after a move. GitHub Pages gives a repository one address, so step 2 needs a host that can serve two.

## Keeping it up to date

```bash
npm run check
```

This looks for newly published games that aren't in the arcade, cover art that a game has changed, and broken links, then says what to do about each. GitHub runs it every Monday and after each change to the game list. If it finds something, it opens an issue, and the issue closes by itself once everything is fixed.

It can't spot a new game added inside an existing jam, a game whose rules or controls changed, or a picture taken from a running game (`'shot'`).

GitHub pauses weekly checks after 60 days without a change to the repository. To start them again, open the **Actions** tab, pick the check and turn it back on.

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages.

## Credits and license

Made with [Playroom](https://github.com/dills122/playroom), Tailwind CSS 4 and Astro. The [MIT license](LICENSE) covers this site's code. The pictures come from the games and stay under each game's own terms. The fonts, Fredoka and Nunito, are under the SIL Open Font License, and the scoreboard library, [Scorecade](https://github.com/Baby-Grand-Amusements/scorecade), is under the MIT license. [Their licenses](public/licenses/) ship with the site.
