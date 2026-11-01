/**
 * The yard objects and all the copy that goes with them.
 *
 * Every `valid` and `why` string is content, not decoration: the explanation is
 * the actual teaching. Keep them one short sentence, aimed at a 7 year old.
 * The drawings live in `src/art/ItemArt.tsx`, keyed by `id`.
 *
 * HALACHIC REVIEW REQUIRED before this ships anywhere public.
 */

export type Role = 'wall' | 'schach'

export interface Item {
  id: string
  label: string
  role: Role
  valid: boolean
  /** Shown on a green check. */
  praise: string
  /** Shown on a red X. Empty for valid items. */
  why: string
}

export const ITEMS: Item[] = [
  {
    id: 'palm',
    label: 'Palm branches',
    role: 'schach',
    valid: true,
    praise: 'It grew from the ground and then it was cut. Perfect schach!',
    why: '',
  },
  {
    id: 'loose-sheet',
    label: 'Loose sheet',
    role: 'wall',
    valid: false,
    praise: '',
    why: 'A loose sheet waves in the wind. If it moves, it is not a wall. Tie it tight!',
  },
  {
    id: 'bamboo',
    label: 'Bamboo poles',
    role: 'schach',
    valid: true,
    praise: 'Grows from the ground and lies nice and light on the roof.',
    why: '',
  },
  {
    id: 'tarp',
    label: 'Plastic tarp',
    role: 'schach',
    valid: false,
    praise: '',
    why: 'Plastic did not grow from the ground, so it cannot be schach.',
  },
  {
    id: 'wood-panels',
    label: 'Wooden panels',
    role: 'wall',
    valid: true,
    praise: 'Strong panels that stand up in the wind. That is a real wall!',
    why: '',
  },
  {
    id: 'pine',
    label: 'Pine branches',
    role: 'schach',
    valid: true,
    praise: 'Great schach, and it makes the whole sukkah smell amazing.',
    why: '',
  },
  {
    id: 'hole',
    label: 'Wall with a hole',
    role: 'wall',
    valid: false,
    praise: '',
    why: 'A wall with a big hole in the middle is not a wall. Close the gap!',
  },
  {
    id: 'metal',
    label: 'Metal sheet',
    role: 'schach',
    valid: false,
    praise: '',
    why: 'Metal did not grow either. That is a roof, not schach.',
  },
  {
    id: 'canvas',
    label: 'Tied canvas',
    role: 'wall',
    valid: true,
    praise: 'Tied tight to the frame, so it will not flap around.',
    why: '',
  },
  {
    id: 'mat',
    label: 'Schach mat',
    role: 'schach',
    valid: true,
    praise: 'Only a mat made specially for schach. This one has a hechsher!',
    why: '',
  },
  {
    id: 'stone',
    label: 'Stone blocks',
    role: 'wall',
    valid: true,
    praise: 'Heavy stone. Nothing is knocking that over.',
    why: '',
  },
  {
    id: 'board',
    label: 'Wide board',
    role: 'schach',
    valid: false,
    praise: '',
    why: 'A board this wide counts as a ceiling, not schach.',
  },
]

export const ITEM_BY_ID: Record<string, Item> = Object.fromEntries(
  ITEMS.map((i) => [i.id, i]),
)

/** Copy that does not belong to any single object. */
export const SCENE_COPY = {
  balcony:
    'There is a balcony right above there. Schach has to be under open sky!',
  wallOnRoof: 'Wood and canvas go on the sides. Schach goes on top!',
  schachOnWalls: 'Schach goes up on the roof, not down here!',
  allFull: 'It is already full there. Try somewhere else!',
  winTitle: 'Your sukkah is ready!',
  winText: 'Walls up, schach on top, and you can see the stars through it.',
}
