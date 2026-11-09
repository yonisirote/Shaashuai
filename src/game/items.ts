/**
 * The yard objects.
 *
 * The game is completely wordless: the child learns from the shape of the
 * object, the sound, the green check and the red X. `label` exists only as the
 * accessible name (aria-label), never as visible text.
 *
 * Every object has a distinct silhouette and colour family so a 6-year-old can
 * tell them apart at a glance:
 * - Grows from the ground (kosher schach): palm frond, bamboo poles, pine
 *   branch with pinecones, cut tree log with leaves.
 * - Solid wall materials (kosher walls): wooden wall panel, grey stone blocks,
 *   red clay bricks.
 * - Obvious non-kosher items: steel I-beam & pipe, metal bucket, open
 *   cardboard box.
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
  { id: 'wood-panels', label: 'Wooden wall panel', role: 'wall', valid: true },
  { id: 'bamboo', label: 'Bamboo poles', role: 'schach', valid: true },
  { id: 'metal', label: 'Steel beam and pipe', role: 'schach', valid: false },
  { id: 'pine', label: 'Pine branch with pinecones', role: 'schach', valid: true },
  { id: 'log', label: 'Cut tree log', role: 'schach', valid: true },
  { id: 'stone', label: 'Stone blocks', role: 'wall', valid: true },
  { id: 'bricks', label: 'Red clay bricks', role: 'wall', valid: true },
  { id: 'bucket', label: 'Metal bucket', role: 'schach', valid: false },
  { id: 'box', label: 'Cardboard box', role: 'wall', valid: false },
]

export const ITEM_BY_ID: Record<string, Item> = Object.fromEntries(
  ITEMS.map((i) => [i.id, i]),
)
