# Shwimpcade

An arcade of browser games, most of them starring a cat named Shwimp. The name is a working title.

## See it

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
| Change the address | Edit `site` and `base` in `astro.config.mjs` |

`npm run build` writes the finished site to `dist/`. It's plain files, so any web host will do.

[The full game list](docs/games.md) has every game with its controls and whether it plays on a phone.

## How it works

- Every game has a page. Play puts the game in the cabinet on that page. On a phone it opens the game's own page instead, so it gets the whole screen.
- Search is on the page that lists every game. It runs in the browser, with no server.
- The site and the games share one address, so saves and player names carry over between them.

## What it's made with

[Playroom](https://github.com/dills122/playroom) for the look, Tailwind CSS 4 and Astro. The pictures come from each game's own repository.
