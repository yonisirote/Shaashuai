/**
 * Scene geometry for the Hanukkah game.
 *
 * Two scenes share this file, both on the same fixed 1200x760 stage that the
 * sukkah game uses:
 *
 *  - The room: a cutaway living room in one-point perspective. The back wall
 *    has two windows and an open door, and through every opening you can see
 *    the street. That is the whole lesson: the menorah belongs where the
 *    street can see it. Interior spots (table, sideboard, walls, floor) give
 *    the amber "not here".
 *
 *  - The close-up: the chosen spot blown up, with the big menorah, the candle
 *    tray, and the match. Cup positions are fixed stage coordinates so the
 *    tap zones and the drawing can never drift apart.
 *
 * On night N the N rightmost cups (8..N-1 in left-to-right indexing, i.e.
 * indices 8-N .. 7) accept candles. Nothing is ever drawn dashed: which cups
 * take candles is part of the game.
 */

import { STAGE, type Rect } from '../game/layout'

export { STAGE }

/** Where the floor meets the back wall. */
export const GROUND_Y = 560

// ---------------------------------------------------------------- room

export const BACK_WALL = { left: 240, right: 960, top: 72, bottom: GROUND_Y }

export const WINDOW_A = { x: 300, y: 170, w: 110, h: 140 }
export const WINDOW_B = { x: 720, y: 170, w: 110, h: 140 }
export const DOORWAY = { x: 505, y: 128, w: 120, h: GROUND_Y - 128 }

/** Tempting interior spots. They get the amber "not here", never red. */
export const TABLE = { x: 300, y: 462, w: 170, h: 58 }
export const SIDEBOARD = { x: 70, y: 452, w: 162, h: 104 }
export const COUCH = { x: 975, y: 442, w: 195, h: 118 }

/** The little stool standing just outside the door, out on the walkway —
 *  right up against the post on the right as we face the door from inside
 *  (the left of those walking in), opposite the mezuzah. Its far side tucks
 *  behind the door frame. */
export const DOOR_STOOL = { x: 570, y: 444, w: 56, h: 14 }

export type Spot = 'windowA' | 'windowB' | 'door'

export interface SpotDef {
  id: Spot
  /** Generous catch area for the drop. */
  zone: Rect
  /** Where the menorah stands once placed (base centre, on the ledge/floor). */
  anchor: { x: number; y: number }
  /** What the zoom centres on. */
  focus: { x: number; y: number }
}

export const SPOTS: SpotDef[] = [
  {
    id: 'windowA',
    zone: { x: WINDOW_A.x - 18, y: WINDOW_A.y + 55, w: WINDOW_A.w + 36, h: 185 },
    anchor: { x: WINDOW_A.x + WINDOW_A.w / 2, y: WINDOW_A.y + WINDOW_A.h + 18 },
    focus: { x: WINDOW_A.x + WINDOW_A.w / 2, y: WINDOW_A.y + 70 },
  },
  {
    id: 'windowB',
    zone: { x: WINDOW_B.x - 18, y: WINDOW_B.y + 55, w: WINDOW_B.w + 36, h: 185 },
    anchor: { x: WINDOW_B.x + WINDOW_B.w / 2, y: WINDOW_B.y + WINDOW_B.h + 18 },
    focus: { x: WINDOW_B.x + WINDOW_B.w / 2, y: WINDOW_B.y + 70 },
  },
  {
    id: 'door',
    zone: { x: DOORWAY.x - 14, y: DOORWAY.y + 220, w: DOORWAY.w + 28, h: GROUND_Y - DOORWAY.y - 220 },
    /** the plinth sits on the stool's near side, so the menorah hugs the
     *  post and the last candle grazes the frame rather than crossing it */
    anchor: { x: 585, y: DOOR_STOOL.y + 8 },
    focus: { x: 585, y: 400 },
  },
]

export const SPOT_BY_ID: Record<Spot, SpotDef> = Object.fromEntries(
  SPOTS.map((s) => [s.id, s]),
) as Record<Spot, SpotDef>

/** The sideboard in the corner is where the menorah waits to be picked up.
 *  `y` is the base line: the plinth rests on the sideboard's top face, not
 *  on its drawer front. */
export const MENORAH_START = { x: SIDEBOARD.x + SIDEBOARD.w / 2 + 4, y: SIDEBOARD.y }

/** Everything below this is "in the room" and gives feedback when missed. */
export const ROOM_TOP = 100

// ---------------------------------------------------------------- close-up

/** The nine cups in close-up coordinates. Index 8 is the raised shamash. */
export const CUP_X = Array.from({ length: 8 }, (_, i) => 348 + i * 72)
export const SHAMASH_X = 600

/** Wick hit targets: the tip of a seated candle, with a generous radius. */
export const WICK = {
  branchY: 480,
  shamashY: 344,
  /** Generous: the child aims the flame, and hands are not precise. */
  r: 66,
  shamashR: 62,
}

export const TRAY = {
  x: 70,
  y: 648,
  /** The nine colour wells: eight branches plus a distinct shamash choice. */
  slot: { w: 28, gap: 4, h: 58 },
}

export const MATCHBOX = { x: 946, y: 648, w: 178, h: 62 }

export interface CandleColor {
  id: string
  /** Accessible name only. Nothing renders this. */
  label: string
  hex: string
}

export const CANDLE_COLORS: CandleColor[] = [
  { id: 'red', label: 'Red candle', hex: '#e0344b' },
  { id: 'orange', label: 'Orange candle', hex: '#f2812e' },
  { id: 'yellow', label: 'Yellow candle', hex: '#f4c93c' },
  { id: 'green', label: 'Green candle', hex: '#4fae4e' },
  { id: 'teal', label: 'Teal candle', hex: '#3bb3b0' },
  { id: 'blue', label: 'Blue candle', hex: '#4a7de0' },
  { id: 'purple', label: 'Purple candle', hex: '#9a5fd0' },
  { id: 'pink', label: 'Pink candle', hex: '#ef7dbb' },
  { id: 'brown', label: 'Brown candle', hex: '#8a5a36' },
]

// ---------------------------------------------------------------- helpers

/** Branch cup indices that take candles on night n (1-8): the n rightmost. */
export function cupsForNight(n: number): number[] {
  return Array.from({ length: n }, (_, i) => 8 - n + i)
}

/** How far into the whole 8-night session we are. */
export const LAST_NIGHT = 8
