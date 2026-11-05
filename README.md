# Shaashuai

Jewish-themed games for kids (roughly 6–10). English only for now.

**First game: Build a Sukkah** — a wordless backyard scene with objects scattered
around. Drag the right ones into the sukkah. Kosher objects snap in with a green
check and a chime; the wrong ones bounce back with a red X and a buzz. A high
balcony hangs over part of the yard, and schach dropped in its shade is rejected
— schach has to be under open sky.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

`npm run build` → static files in `dist/`. `npm run typecheck` for TypeScript.

## How it is put together

| File | What it does |
| --- | --- |
| `src/game/items.ts` | Every yard object: accessible name, role, kosher or not. **This is the content.** |
| `src/game/layout.ts` | Scene geometry in a fixed 1200×760 coordinate space: wall and roof slots, house, balcony, where objects start. |
| `src/components/SukkahScene.tsx` | The drawing: sky, hedge, house, balcony, sukkah frame, filled walls and schach, night mode. |
| `src/art/ItemArt.tsx` | The ten hand-drawn SVG objects (one switch, 112×84 viewBox, drawn to be recognisable at about 120px wide). |
| `src/art/patterns.tsx` | SVG patterns for placed materials (wood, stone, metal, palm, bamboo, pine, log) and scenery gradients. |
| `src/components/YardItem.tsx` | One draggable object (pointer events, works on mouse, pen and touch). |
| `src/App.tsx` | Game state, hit-testing on drop, feedback banner, HUD, celebration. |
| `src/lib/sound.ts` | Synthesised WebAudio sound effects — no audio files. |

The stage is always 1200×760 and is scaled as a whole to the viewport, so layout
numbers and hit-testing math stay in one coordinate space. That is why a tablet
and a desktop behave identically.

## Design rules we are deliberately keeping

- **No fail state.** No lives, no timer, no score to lose. Dropping something into
  the grass does nothing at all.
- **Three kinds of feedback.** Green ✓ = correct. Amber ☝️ = right object, wrong
  place (a hint, not a rejection). Red ✗ = not kosher.
- **No words at all.** No title, counters, labels, tooltips or explanations. A
  child reads the scene instead: filled walls, dashed empty slots, a shadow under
  the balcony. Feedback is shape, colour and sound.
- **One object, one glance.** Ten objects, each a single familiar thing (branch,
  log, rock, metal sheet, box). If an object needs a second look to name, it is
  the wrong object for this age group, however halachically interesting it is.
  That is why tied canvas, schach mats and loose sheets were cut.

## Known gaps in this prototype

- The object art is hand-drawn placeholder SVG, good enough to test the game with
  kids but not final commissioned illustration. All ten live in one file.
- With no words there is nothing that explains *why* an object is wrong. If that
  teaching turns out to be needed, the right place for it is voice-over, not text
  on screen.
- No tap-to-place fallback yet (drag only). Kids with fine-motor difficulty, and
  anyone on a trackpad, will want "tap the object, then tap the slot".
- Walls are 3 slots and all must be filled. The real halachic minimum is two full
  walls plus part of a third (some hold three); the count lives in
  `WALL_SLOTS` in `layout.ts` and is easy to change. Schach is 4 sections.
- The balcony is a fixed part of the scenery. A better version lets the kid
  choose *where* to build, and therefore notice the balcony themselves.
- No persistence, no second game, no Hebrew, no RTL, no voice-over.

## Halachic review still needed

Every `role` and `valid` flag in `src/game/items.ts` should be checked by a rav
before this goes anywhere public, in particular:

- minimum wall count and how the slot count implies it
- whether a metal sheet is the right example of a kosher wall
- whether a whole log is the right example of kosher schach
- boards wider than 4 tefachim as schach
- whether a balcony may overhang part of the sukkah
