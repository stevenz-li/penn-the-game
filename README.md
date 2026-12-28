# Penn: The Game

**Everyone gets the address. One of you goes to Penn State.**

Play it: **https://www.stevenzli.com/penn** (phone or laptop, nothing to install)

![Penn, painted](previews/cover.jpg)

A real-time multiplayer game for three to ten, by Class Board 2027. You walk Penn's campus inside an oil painting. Every night, everyone gets a sealed invitation to a secret spot on campus, except the one who goes to Penn State.

1. **Walk.** Get to the party and be seen there. Run your errands on the way so the address isn't obvious. Throw toast.
2. **Answer.** Everyone answers the same question about the party. Prove you were there without giving it away.
3. **Accuse.** Talk it out and vote at once, while the one from Penn State quietly guesses the address.
4. **See what happened.** Everyone's walk is drawn on an old map of campus.

Four nights, four years: Move-In Day, a blackout, a rainy rush where one person was sent to the wrong address, and Feb Club in the snow. Most Clout is Class President.

![Freshman, sophomore, junior and senior year](previews/campus.jpg)

No friends awake? Practice with computers.

## How it works

- `play/` is the finished game. It is plain files: put the folder on any website and it runs. It has to be served from a web address, not opened as a file.
- One player's browser hosts the room and the others connect to it directly. The free [PeerJS](https://peerjs.com) service only introduces them. If the host's page reloads, the room comes back by itself.
- Some networks block direct connections. On stevenzli.com those players are carried by a small relay (`game/relay.ts`, served at `/api/penn`). Without that endpoint the game still works, but players on strict networks may not be able to join.
- `game/` is the source. `cd game && npm install`, then `npm run build` rebuilds `play/play.js` and `npm test` plays hundreds of games and prints the balance.
- The rules are in `game/src/core.js`, every line of writing is in `game/src/words.js`, and the campus layout is in `game/src/map.js`.

It has been tested with computers and in three connected browsers. It has not been playtested by a room of people yet.

## The board game

This started as a Penn version of Tim Draper and Heidi Roizen's 1981 *Stanford: The Game*. That one is here too: play it on screen from the game's front page, or see the printable design.

![The board](previews/Main.jpg)

Download the repo (Code > Download ZIP) and open `index.html` for every sheet, or browse: [box lid](previews/BoxLid.jpg), rules [1](previews/Rules1.jpg) and [2](previews/Rules2.jpg), [Poor Richard cards](previews/PoorRichard.jpg), [transcripts](previews/Transcripts.jpg), [tokens and player record](previews/Record.jpg), [25th reunion chart](previews/Reunion.jpg).

Its words and numbers are in `src/game.js`. `node src/build.js` rebuilds `sheets/`, and `node src/sim.js` checks the balance. The Python scripts in `src/` paint `assets/` from original scans that are too large to keep here.

## Before this is printed or sold

- Get the University's approval to use the Penn name.
- Check the real names used, such as Smokes, Allegro and Marriage Pact.
- Re-export the printed art larger. It is sized for screens.

Paintings and typefaces are credited in [CREDITS.md](CREDITS.md). Satire. Not an official University publication, and no relation to Penn State.
