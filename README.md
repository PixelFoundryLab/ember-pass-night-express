# Ember Pass Night Express — a card duel through five carriages

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/PixelFoundryLab/ember-pass-night-express/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/PixelFoundryLab/ember-pass-night-express/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A complete, original card game built for the [make.fun "Make the best card game" bounty](https://make.fun/bounty/best-card-game-20261218-0000). Midnight on the Ember Pass line: you are the Lantern Keeper, and five carriages stand between you and the dawn — Baggage, Sleeper, Dining, Observation, and the Engine, where the Conductor of the Last Lantern decides who sees the sunrise.

## The duel

- **Read the intent, then counter it** — every rival telegraphs their next move in a big chip over the table: ATTACK 9, CHARGING 15!, GUARD +8, MEND +8. A charge is always followed by its blow, so you can spend steam on block, heal, or race them down first.
- **Four suits, colour and shape** — Ember triangles burn, Tide discs draw, Pine diamonds guard and mend, Brass squares mint steam. Big values and costs stay readable at thumbnail size.
- **Combos reward ordering** — chaining one suit builds a streak that fattens every number (+2, then +4 power); playing values in a rising run vents +1 steam and draws a card. The order of a hand is a decision, not just its cost.
- **Steam economy** — 3 steam a turn, growing to 6 as the night deepens; cheap cantrips and Brass cards bend the curve.
- **Five carriages, escalating rivals** — Brakeman Boro, Ticket Witch Vera, Chef Marrow, the Stowaway Twins (double strikes), and the Conductor (106 HP, 20-point charges). The route map across the top tracks the journey; miles score every point of damage.
- **Draft or rest** — win a carriage and pick 1 of 3 stronger cards for your deck, or rest by the stove and heal 14. Sixteen starter cards, twelve reward cards.
- **Feel** — cards deal, hover, fly and snap; damage floaters, combo banners, screen shake, synthesized WebAudio (card snaps, lantern chimes, the doom bell, a dawn arpeggio). All art is CSS/SVG drawn in code — snowbound pass, carriage windows, rival portraits — no emoji, no image or audio files, no network.

## Controls

- Mouse: click a card to play it, END TURN to pass.
- Keyboard: 1–7 play a card, Space/Enter ends the turn, R restarts after dawn or darkness.

## Run it

Static files, no build step: serve `game/` with any static server, or

```
node serve.ts        # http://localhost:8080
```

Hand-in (writes `/output`, or `MAKEFUN_OUTPUT_DIR`):

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html`, `game/styles.css` — the carriage table.
- `game/src/cards.js` — suits and the card catalogue.
- `game/src/opponents.js` — five carriages and their telegraphed intent AI.
- `game/src/battle.js` — the duel engine (steam, block, turns, the run).
- `game/src/combos.js` — suit streaks and rising runs.
- `game/src/deck.js` — seeded shuffle, draw/discard, reward draft.
- `game/src/render.js`, `game/src/cardArt.js` — table painting and code-drawn art.
- `game/src/screens.js` — title, draft, dawn victory, lantern-out loss.
- `game/src/audio.js` — synthesized sound.
- `game/src/main.js` — boot, input, event choreography.
- `main.ts`, `vendor/makefun-game.ts` — the make.fun hand-in.
