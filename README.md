# Penn: The Game

A Penn board game by Class Board 2027, built on the structure of Tim Draper and Heidi Roizen's 1981 *Stanford: The Game*. Two to six players go around campus for four years, trying to graduate with the highest GPA and the most Clout.

**This is a draft for review.** It has been balanced in simulation but not yet played by people.

![The board](previews/Main.jpg)

![Box lid](previews/BoxLid.jpg)

## Look at everything

Download the repo (Code > Download ZIP) and open `index.html`, or browse the images here:

| Sheet | Image |
| --- | --- |
| Board | [previews/Main.jpg](previews/Main.jpg) |
| Box lid | [previews/BoxLid.jpg](previews/BoxLid.jpg) |
| Rules | [page 1](previews/Rules1.jpg), [page 2](previews/Rules2.jpg) |
| Poor Richard cards (24) | [previews/PoorRichard.jpg](previews/PoorRichard.jpg) |
| Transcript cards (16) | [previews/Transcripts.jpg](previews/Transcripts.jpg) |
| Tokens and player record | [previews/Record.jpg](previews/Record.jpg) |
| 25th reunion chart | [previews/Reunion.jpg](previews/Reunion.jpg) |

## Change something

All the words and numbers are in `src/game.js`. Edit it, then run:

```
node src/build.js   # rebuilds the pages in sheets/
node src/sim.js     # plays 20,000 games per player count and prints the balance
```

The images in `previews/` are not rebuilt by these commands. Long new text may need its size adjusted in `src/fit.json`.

The Python scripts in `src/` paint the images in `assets/`. They need the original scans, which are too large to keep here. See [CREDITS.md](CREDITS.md).

## Before this is printed or sold

- Get the University's approval to use the Penn name.
- Check the real names on the board and cards, such as Smokes, Allegro and Marriage Pact.
- Re-export the art larger. It is sized for screens.

Satire. Not an official University publication.
