# The Lady's Hour

The late, scary side of Shwimpcade, for older kids. Catherine (the Lady) runs it instead of Cynthia (the Shwimp). Two sides of one place, the way Cartoon Network and Adult Swim share a channel.

## What it has to do

- Feel like the same arcade with somebody else in charge: same sign, tabs, buttons, lettering and carpet, made from the same Playroom parts.
- Go from the front door to playing a game, with an obvious way back at every step.
- Keep a little kid from landing there by accident.
- Say what is in each game before it is played.

It must not become a recolored copy of the daytime side, ask anybody's age, collect anything, or switch itself on at night. No new games are part of this.

## Decided with the owner

- **Name:** The Lady's Hour.
- **Look:** "her house". Each game is a room with its own wallpaper and color, stacked with floors between them, and the rooms get darker on the way down.
- **Playroom first.** Hand-drawn parts are only the Lady, her chair, the wallpapers and the eyes in the dark.

- **Room to move.** Her side should be able to have its own subdomain later without being rebuilt.

## Proposed, and not objected to

- It lives inside Shwimpcade at `/shwimpcade/ladys-hour/`, so saves and scores keep working.
- The way in is a lamp under the footer of the front page. It asks "are you sure" every time.
- Scary, dark and strange is allowed. Jump scares are labeled. No swearing, and nothing for grown-ups only.
- Five games to start. *There, There* is new to the arcade and only on her side. *May I Be Excused?* moves from the daytime side to hers. *Nothing There*, *The Great Indoors* and *Please Hold for the Moon* are on both.

## Approaches

1. **One layout with two sides (chosen).** The arcade's layout learns which side it is on and changes its sign, tabs, colors and footer. Player, pictures and page changes are shared, so a fix on one side reaches both.
2. **A second layout for her side.** Simpler to start, but the two would drift apart, and the owner asked for the same site.
3. **One set of pages that changes color when the lamp is clicked.** The quickest crossover, but links to her side could not be shared or guarded, and daytime pages would carry her games.

## How it works

### Pages

| Address | What it is |
| --- | --- |
| `/ladys-hour/` | Her front page: the Lady in her chair, then the five rooms |
| `/ladys-hour/<game>/` | A room: the game in the cabinet, what is in it, how to play, and the next room |
| `/play/may-i-be-excused/` | Its old address, which is already public. It leads to the new one |

The three shared games keep their daytime pages, which stay the main address for search engines.

### Going over

1. The lamp goes out, and the arcade goes dark strip by strip. It only ever gets darker, so nothing flashes.
2. Two green eyes open. "Cynthia has gone to bed." The choices are **Back to Shwimpcade**, which is selected, and **Stay up**.
3. The eyes close on black, and her page comes up out of the same black, so there is no seam.

**Turn the lights on** is in her sign on every page. Her page goes dark, and the arcade's lights come back on strip by strip.

With reduced motion, both ways are instant. Without JavaScript, the lamp is an ordinary link.

### Arriving by a direct link

Anybody who opens one of her pages without having said **Stay up** gets the same question first, before anything else is drawn. The answer lasts until the tab closes or the lights are turned on, and is kept only in that tab. Daytime pages don't load hers ahead of time, because a page loaded early can't know the answer.

### Games

`src/data/games.mjs` stays the one place to edit. It gains the games that are only on her side, and a list of rooms: game, time, room name, colors, the Lady's line, what is in it, and where its softer option is. `npm run art`, `npm run list` and `npm run check` cover her games too.

The time on each room is its place in the order of scariness, from five past midnight to five to one. The order and the notes come from playing the games, not from their descriptions.

The two that are properly frightening also say what age they suit, *There, There* 12 and up and *May I Be Excused?* 13 and up.

### An address of her own, later

- Her address is one line in `src/links.mjs`, and every link between the sides goes through it.
- The answer to "are you sure" is handed over in the address (`#stay-up`), and so is coming back (`#lights-on`). A subdomain can't read what the main address has saved, so nothing depends on that.
- One build serves both addresses, with her front door at `ladys-hour/`. This was tested with two separate addresses on one computer.

### Phones

As in the daytime, a game opens on its own page and has the whole screen. The clock in the margin shows only where there is a margin.

## Done means

- The way in, the question, a room, a game, and the way back all work in Chromium, Firefox and WebKit, on a phone size and a computer size.
- The change of sides is checked frame by frame at normal and slow speed, both ways, and shows no flash, ghosting or jump.
- A direct link to any of her pages asks first, and never shows the page before the question.
- `npm run build` and `npm run check` pass, and every daytime page still opens and looks the same, apart from the lamp and the game that moved.
- The README covers her side.
- It is committed on this branch. Nothing is pushed or published until the owner says so.

## Left to the builder

File layout, exact wording, wallpaper details and timings, within the look the owner approved.
