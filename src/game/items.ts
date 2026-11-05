/**
 * The yard objects.
 *
 * The game is deliberately wordless: the child learns from the shape of the
 * object, the sound, the green check and the red X. `label` exists only as the
 * accessible name (title / aria-label), never as visible text.
 *
 * The roster is short and blunt. A child has to recognise every object in one
 * glance at ~130px, so each item is a single familiar thing: a branch, a rock,
 * a metal sheet, a box.
 */

export type Role = 'wall' | 'schach'

export interface Item {
  id: string
  /** Accessible name only. Nothing renders this. */
  label: string
  role: Role
  valid: boolean
}

export const ITEMS: Item[] = [
  { id: 'palm', label: 'Palm branch', role: 'schach', valid: true },
  { id: 'wood-panels', label: 'Wooden panels', role: 'wall', valid: true },
  { id: 'bamboo', label: 'Bamboo poles', role: 'schach', valid: true },
  { id: 'tarp', label: 'Plastic tarp', role: 'schach', valid: false },
  { id: 'pine', label: 'Pine branches', role: 'schach', valid: true },
  { id: 'log', label: 'Wood log', role: 'schach', valid: true },
  { id: 'stone', label: 'Stone blocks', role: 'wall', valid: true },
  { id: 'metal', label: 'Metal sheet', role: 'wall', valid: true },
  { id: 'board', label: 'Wide board', role: 'schach', valid: false },
  { id: 'box', label: 'Cardboard box', role: 'wall', valid: false },
]

export const ITEM_BY_ID: Record<string, Item> = Object.fromEntries(
  ITEMS.map((i) => [i.id, i]),
)
