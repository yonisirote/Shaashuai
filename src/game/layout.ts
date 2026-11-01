/**
 * Scene geometry for the Yard / Sukkah stage.
 *
 * Everything is expressed in "stage units" against a fixed 1200x760 canvas.
 * The stage is scaled as a whole to fit the viewport (see App.tsx), so these
 * numbers are the single source of truth for both drawing and hit-testing.
 */

export const STAGE = { w: 1200, h: 760 }

/** Where the grass meets the sky. Objects stand on the grass below this line. */
export const GROUND_Y = 575

/** Roof band (schach goes here). Sits directly on top of the walls. */
const ROOF_Y = 288
const ROOF_H = 44

/** Wall band. */
const WALL_Y = ROOF_Y + ROOF_H // 332

export const SUKKAH = {
  left: 240,
  right: 600,
  roofTop: ROOF_Y,
  wallTop: WALL_Y,
  floorY: GROUND_Y,
}

export type SlotKind = 'wall' | 'schach'

export interface Slot {
  id: string
  kind: SlotKind
  x: number
  y: number
  w: number
  h: number
}

function row(count: number, startX: number, width: number, y: number, h: number, kind: SlotKind) {
  return Array.from({ length: count }, (_, i) => ({
    id: `${kind}-${i}`,
    kind,
    x: startX + i * width,
    y,
    w: width,
    h,
  })) satisfies Slot[]
}

/** Three walls, the classic sukkah. 120 wide each. */
export const WALL_SLOTS: Slot[] = row(3, SUKKAH.left, 120, WALL_Y, GROUND_Y - WALL_Y, 'wall')

/** Four schach sections covering the roof. 90 wide each. */
export const ROOF_SLOTS: Slot[] = row(4, SUKKAH.left, 90, ROOF_Y, ROOF_H, 'schach')

/** The whole structure — dropping anywhere in here counts as "into the sukkah". */
export const SUKKAH_AREA = {
  x: SUKKAH.left - 10,
  y: ROOF_Y - 26,
  w: SUKKAH.right - SUKKAH.left + 20,
  h: GROUND_Y - ROOF_Y + 26,
}

/** Dropping schach here is easy to do by accident, and teaches the balcony rule. */
export const BALCONY = { x: 620, y: 178, w: 240, h: 40 }
export const BALCONY_SHADOW = { x: BALCONY.x, y: BALCONY.y + BALCONY.h, w: BALCONY.w, h: GROUND_Y - (BALCONY.y + BALCONY.h) }

export const HOUSE = { x: 860, y: 190, w: 340, h: GROUND_Y - 190 }

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

export function inRect(r: Rect, x: number, y: number) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h
}

export function center(r: Rect) {
  return { x: r.x + r.w / 2, y: r.y + r.h / 2 }
}

export function distanceSq(a: { x: number; y: number }, b: { x: number; y: number }) {
  const dx = a.x - b.x
  const dy = a.y - b.y
  return dx * dx + dy * dy
}

/** Where each yard object starts out. Scattered across the grass, deliberately mixed. */
export const SCATTER: { x: number; y: number }[] = [
  { x: 40, y: 596 },
  { x: 160, y: 596 },
  { x: 280, y: 596 },
  { x: 400, y: 596 },
  { x: 520, y: 596 },
  { x: 640, y: 596 },
  { x: 760, y: 596 },
  { x: 880, y: 596 },
  { x: 40, y: 676 },
  { x: 160, y: 676 },
  { x: 280, y: 676 },
  { x: 400, y: 676 },
]

export const ITEM_SIZE = { w: 96, h: 78 }
