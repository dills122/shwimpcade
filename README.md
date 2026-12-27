# Shwimpcade

An arcade of 54 free browser games, many of them starring a cat named Shwimp.

**[Play at dills122.github.io/shwimpcade](https://dills122.github.io/shwimpcade/)**

## Run it here

```bash
npm install
npm run preview
```

Then open http://localhost:5210/shwimpcade/. This shows the finished site, with the games coming through from the web.

While changing things, use `npm run dev` instead. It updates as you save.

Scoreboards say “Scores are napping” in both, because the score service only talks to the real site.

## Change it

| To do this | Do this |
| --- | --- |
| Add, move or reword a game | Edit `src/data/games.mjs`, then run `npm run art` and `npm run list` |
| Change the top picks | Edit `picks` in `src/data/games.mjs`. The first one gets the big window, and needs a `hero` picture |
| Give a game a scoreboard | Add its `boards` in `src/data/games.mjs`. The game itself has to post scores first |
| Update the scoreboard component | Copy `dist/shwimp-scores.js` from [shwimp-scores](https://github.com/dills122/shwimp-scores) into `public/scores/` |
| Change a picture's crop | Edit the game's `art` line, then run `npm run art` |
| Fetch a game's picture again after it changed | Run `npm run art -- --fresh` |
| Change the address | Edit `site` and `base` in `astro.config.mjs` |

`npm run build` writes the finished site to `dist/`. It's plain files, so any web host will do.

[The full game list](docs/games.md) has every game with its controls and whether it plays on a phone.

## How it works

- Every game has a page. Play puts the game in the cabinet on that page. On a phone it opens the game's own page instead, so it gets the whole screen.
- Search is on the page that lists every game. It runs in the browser, with no server.
- The site and the games share one address, so saves and player names carry over between them.
- The games aren't copied here. The arcade opens each one from its own address, so an update to a game shows up by itself, usually within ten minutes.
- What does live here is each game's title, description and picture. Those change only when somebody changes them here.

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

Made with [Playroom](https://github.com/dills122/playroom), Tailwind CSS 4 and Astro. The [MIT license](LICENSE) covers this site's code. The pictures come from the games and stay under each game's own terms. The fonts, Fredoka and Nunito, are under the SIL Open Font License, and the scoreboard library, [shwimp-scores](https://github.com/dills122/shwimp-scores), is under the MIT license. [Their licenses](public/licenses/) ship with the site.
