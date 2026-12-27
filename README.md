# Shwimpcade

An arcade of browser games, most of them starring a cat named Shwimp. The name is a working title.

## See it

```bash
npm install
npm run dev
```

Then open http://localhost:5210/shwimpcade/.

## Change it

| To do this | Do this |
| --- | --- |
| Add, move or reword a game | Edit `src/data/games.mjs`, then run `npm run art` and `npm run list` |
| Change the top picks | Edit `picks` in `src/data/games.mjs`. The first one gets the big window, and needs a `hero` picture |
| Change a picture's crop | Edit the game's `art` line, then run `npm run art` |
| Change the address | Edit `site` and `base` in `astro.config.mjs` |

`npm run build` writes the finished site to `dist/`. It's plain files, so any web host will do.

[The full game list](docs/games.md) has every game with its controls and whether it plays on a phone.

## What it's made with

[Playroom](https://github.com/dills122/playroom) for the look, Tailwind CSS 4 and Astro. The pictures come from each game's own repository.
