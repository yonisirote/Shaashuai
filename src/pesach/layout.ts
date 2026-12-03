/**
 * Bedikas Chametz — scene geometry and content.
 *
 * The whole game happens on the same fixed 1200x760 stage as the sukkah and
 * menorah games. Ten rooms are searched in order. Every room has one piece of
 * chametz and a handful of places to look: cushions, drawers, boxes, pockets.
 * Which place holds what is shuffled on every play, so the rooms are authored
 * but the search is not.
 *
 * Nothing in this file is shown as text. The labels exist for screen readers
 * only; the child learns from the art.
 */

import { STAGE } from '../game/layout'

export { STAGE }

// ---------------------------------------------------------------- food

/** Breads and baked goods: these always take the found-chametz path. */
export type ChametzFoodId =
  | 'bread'
  | 'challah'
  | 'bagel'
  | 'pita'
  | 'pretzel'
  | 'cracker'
  | 'cookie'
  | 'cake'
  | 'donut'
  | 'pizza'

/** Kosher-for-Pesach food: these only ever get the gentle "not this" nudge. */
export type KosherFoodId =
  | 'matzah'
  | 'apple'
  | 'banana'
  | 'egg'
  | 'potato'
  | 'carrot'
  | 'cheese'
  | 'grapes'
  | 'orange'
  | 'cucumber'

export type FoodId = ChametzFoodId | KosherFoodId

export interface FoodDef {
  id: FoodId
  label: string
  chametz: boolean
}

export const FOODS: Record<FoodId, FoodDef> = {
  bread: { id: 'bread', label: 'A loaf of bread', chametz: true },
  challah: { id: 'challah', label: 'A challah', chametz: true },
  bagel: { id: 'bagel', label: 'A bagel', chametz: true },
  pita: { id: 'pita', label: 'A pita', chametz: true },
  pretzel: { id: 'pretzel', label: 'A pretzel', chametz: true },
  cracker: { id: 'cracker', label: 'A cracker', chametz: true },
  cookie: { id: 'cookie', label: 'A cookie', chametz: true },
  cake: { id: 'cake', label: 'A slice of cake', chametz: true },
  donut: { id: 'donut', label: 'A doughnut', chametz: true },
  pizza: { id: 'pizza', label: 'A slice of pizza', chametz: true },

  matzah: { id: 'matzah', label: 'A piece of matzah', chametz: false },
  apple: { id: 'apple', label: 'An apple', chametz: false },
  banana: { id: 'banana', label: 'A banana', chametz: false },
  egg: { id: 'egg', label: 'An egg', chametz: false },
  potato: { id: 'potato', label: 'A potato', chametz: false },
  carrot: { id: 'carrot', label: 'A carrot', chametz: false },
  cheese: { id: 'cheese', label: 'A wedge of cheese', chametz: false },
  grapes: { id: 'grapes', label: 'A bunch of grapes', chametz: false },
  orange: { id: 'orange', label: 'An orange', chametz: false },
  cucumber: { id: 'cucumber', label: 'A cucumber', chametz: false },
}

/** One source of truth for every interaction: food id, never a copied flag. */
export function isChametz(food: FoodId): boolean {
  return FOODS[food]?.chametz === true
}

export const CHAMETZ_FOODS: readonly ChametzFoodId[] = [
  'bread',
  'challah',
  'bagel',
  'pita',
  'pretzel',
  'cracker',
  'cookie',
  'cake',
  'donut',
  'pizza',
]

export const KOSHER_FOODS: readonly KosherFoodId[] = [
  'matzah',
  'apple',
  'banana',
  'egg',
  'potato',
  'carrot',
  'cheese',
  'grapes',
  'orange',
  'cucumber',
]

// ---------------------------------------------------------------- hiding places

export type CoverKind =
  | 'cushion'
  | 'pillow'
  | 'blanket'
  | 'drawer'
  | 'cabinet'
  | 'box'
  | 'rug'
  | 'chest'
  | 'basket'
  | 'bin'
  | 'binlid'
  | 'backpack'
  | 'washer'
  | 'fridge'
  | 'oven'
  | 'plate'
  | 'clothes'
  | 'coat'
  | 'shoe'
  | 'suitcase'
  | 'crate'
  | 'jar'
  | 'toolbox'
  | 'cloth'
  | 'armrest'
  | 'seat'
  | 'beanbag'
  | 'benchcushion'
  | 'slipper'
  | 'umbrella'

export interface Lift {
  x?: number
  y?: number
  rot?: number
  /** Where the cover pivots when it opens. Defaults to bottom centre. */
  origin?: 'center' | 'bottom' | 'left' | 'right'
}

export interface FoodSpot {
  /** Offset of the food's bottom centre from the spot's bottom centre. */
  dx?: number
  dy?: number
  /** Scale of the 74px food drawing. */
  s?: number
}

export interface SpotDef {
  id: string
  /** Screen-reader name of the thing being moved or found. Never drawn. */
  label: string
  /** Bottom centre of the cover, in stage units. */
  x: number
  y: number
  w: number
  h: number
  /** Missing only on an open spot: food sitting in plain sight. */
  cover?: CoverKind
  lift?: Lift
  food?: FoodSpot
  /** The dark opening or shadow left behind when the cover moves. */
  socket?: 'cavity' | 'shadow' | 'drum' | 'none'
  /** Always holds a piece of food, visible from the start (a plate, a bowl). */
  open?: boolean
}

export interface RoomPalette {
  wallTop: string
  wallBottom: string
  sideTop: string
  sideBottom: string
  floorTop: string
  floorBottom: string
  trim: string
  ceiling: string
  accent: string
}

export type RoomId =
  | 'living'
  | 'kitchen'
  | 'dining'
  | 'bedroom'
  | 'playroom'
  | 'laundry'
  | 'hallway'
  | 'storage'
  | 'garage'
  | 'car'

export interface RoomDef {
  id: RoomId
  /** Screen-reader name only. */
  label: string
  palette: RoomPalette
  spots: SpotDef[]
  /** Typed so a chametz room pool can never contain a kosher food, or vice versa. */
  chametz: readonly ChametzFoodId[]
  kosher: readonly KosherFoodId[]
}

export const BACK_WALL = { left: 160, right: 1040, top: 64, bottom: 548 }
export const GROUND_Y = BACK_WALL.bottom

const CAVITY = 'cavity' as const
const SHADOW = 'shadow' as const

// ---------------------------------------------------------------- rooms

export const ROOMS: RoomDef[] = [
  {
    id: 'living',
    label: 'Living room',
    palette: {
      wallTop: '#6b5a6e',
      wallBottom: '#4b4056',
      sideTop: '#5c4d60',
      sideBottom: '#403646',
      floorTop: '#6d4b35',
      floorBottom: '#4b3224',
      trim: '#382a30',
      ceiling: '#4e4252',
      accent: '#b06a5a',
    },
    chametz: ['bread', 'cookie', 'pretzel', 'cake'],
    kosher: ['apple', 'grapes', 'orange', 'banana'],
    spots: [
      {
        id: 'couch-left',
        label: 'Couch cushion',
        x: 385,
        y: 558,
        w: 158,
        h: 60,
        cover: 'cushion',
        lift: { x: -64, y: -44, rot: -18 },
        socket: SHADOW,
        food: { dy: 4 },
      },
      {
        id: 'couch-right',
        label: 'Couch cushion',
        x: 610,
        y: 558,
        w: 158,
        h: 60,
        cover: 'cushion',
        lift: { x: 68, y: -42, rot: 16 },
        socket: SHADOW,
        food: { dy: 4 },
      },
      {
        id: 'throw-pillow',
        label: 'Throw pillow',
        x: 758,
        y: 508,
        w: 92,
        h: 76,
        cover: 'pillow',
        lift: { x: 76, y: -66, rot: 24 },
        socket: SHADOW,
        food: { dy: 6, s: 0.78 },
      },
      {
        id: 'coffee-drawer',
        label: 'Coffee table drawer',
        x: 615,
        y: 684,
        w: 210,
        h: 54,
        cover: 'drawer',
        lift: { x: 96, y: 26, rot: 4 },
        socket: CAVITY,
      },
      {
        id: 'tv-cabinet',
        label: 'Television cabinet',
        x: 224,
        y: 554,
        w: 118,
        h: 92,
        cover: 'cabinet',
        lift: { x: -8, y: 6, rot: -58, origin: 'left' },
        socket: CAVITY,
        food: { dy: -4, s: 0.72 },
      },
      {
        id: 'armchair',
        label: 'Armchair cushion',
        x: 990,
        y: 614,
        w: 132,
        h: 56,
        cover: 'cushion',
        lift: { x: 58, y: -46, rot: 19 },
        socket: SHADOW,
        food: { dy: 4 },
      },
      {
        id: 'fruit-plate',
        label: 'Plate on the coffee table',
        x: 615,
        y: 604,
        w: 96,
        h: 66,
        open: true,
        socket: 'none',
        food: { dy: 0, s: 0.8 },
      },
    ],
  },

  {
    id: 'kitchen',
    label: 'Kitchen',
    palette: {
      wallTop: '#5f6d5c',
      wallBottom: '#414e44',
      sideTop: '#526156',
      sideBottom: '#38453c',
      floorTop: '#5d4937',
      floorBottom: '#403024',
      trim: '#2d372f',
      ceiling: '#4a574d',
      accent: '#c9a05d',
    },
    chametz: ['bread', 'challah', 'pita', 'bagel', 'pizza'],
    kosher: ['egg', 'cheese', 'cucumber', 'potato', 'matzah'],
    spots: [
      {
        id: 'upper-cabinet',
        label: 'Upper kitchen cabinet',
        x: 290,
        y: 348,
        w: 128,
        h: 124,
        cover: 'cabinet',
        lift: { x: -10, y: 0, rot: -62, origin: 'left' },
        socket: CAVITY,
        food: { dy: -6, s: 0.78 },
      },
      {
        id: 'fridge',
        label: 'Refrigerator',
        x: 936,
        y: 556,
        w: 142,
        h: 262,
        cover: 'fridge',
        lift: { x: -12, y: 0, rot: -54, origin: 'left' },
        socket: CAVITY,
        food: { dy: -34, s: 0.8 },
      },
      {
        id: 'oven',
        label: 'Oven door',
        x: 500,
        y: 552,
        w: 126,
        h: 92,
        cover: 'oven',
        lift: { x: 14, y: 56, rot: -14 },
        socket: CAVITY,
        food: { dy: -6, s: 0.72 },
      },
      {
        id: 'bread-box',
        label: 'Bread box',
        x: 292,
        y: 462,
        w: 112,
        h: 66,
        cover: 'box',
        lift: { x: -30, y: -52, rot: -13 },
        socket: SHADOW,
        food: { dy: 2, s: 0.72 },
      },
      {
        id: 'island-drawer',
        label: 'Kitchen island drawer',
        x: 610,
        y: 700,
        w: 220,
        h: 56,
        cover: 'drawer',
        lift: { x: -100, y: 22, rot: -4 },
        socket: CAVITY,
      },
      {
        id: 'island-plate',
        label: 'Plate on the kitchen island',
        x: 610,
        y: 592,
        w: 98,
        h: 66,
        open: true,
        socket: 'none',
        food: { dy: 0, s: 0.8 },
      },
    ],
  },

  {
    id: 'dining',
    label: 'Dining room',
    palette: {
      wallTop: '#6b4c4a',
      wallBottom: '#4c3536',
      sideTop: '#5b3f40',
      sideBottom: '#402b2c',
      floorTop: '#5c402e',
      floorBottom: '#3e2a1e',
      trim: '#352122',
      ceiling: '#513a3a',
      accent: '#be9058',
    },
    chametz: ['challah', 'bread', 'cake', 'cookie'],
    kosher: ['grapes', 'apple', 'matzah', 'orange'],
    spots: [
      {
        id: 'table-plate',
        label: 'Plate on the dining table',
        x: 480,
        y: 500,
        w: 112,
        h: 46,
        cover: 'plate',
        lift: { x: -86, y: -38, rot: -10 },
        socket: SHADOW,
        food: { dy: 0, s: 0.76 },
      },
      {
        id: 'chair-left',
        label: 'Chair cushion',
        x: 352,
        y: 646,
        w: 108,
        h: 44,
        cover: 'cushion',
        lift: { x: -48, y: -48, rot: -20 },
        socket: SHADOW,
        food: { dy: 4, s: 0.76 },
      },
      {
        id: 'chair-right',
        label: 'Chair cushion',
        x: 852,
        y: 646,
        w: 108,
        h: 44,
        cover: 'cushion',
        lift: { x: 52, y: -46, rot: 20 },
        socket: SHADOW,
        food: { dy: 4, s: 0.76 },
      },
      {
        id: 'sideboard',
        label: 'Sideboard drawer',
        x: 986,
        y: 554,
        w: 154,
        h: 66,
        cover: 'drawer',
        lift: { x: -72, y: 30, rot: -4 },
        socket: CAVITY,
      },
      {
        id: 'china-cabinet',
        label: 'China cabinet',
        x: 208,
        y: 560,
        w: 146,
        h: 218,
        cover: 'cabinet',
        lift: { x: -10, y: 0, rot: -58, origin: 'left' },
        socket: CAVITY,
        food: { dy: -20, s: 0.8 },
      },
      {
        id: 'dining-rug',
        label: 'Dining room rug',
        x: 600,
        y: 720,
        w: 268,
        h: 74,
        cover: 'rug',
        lift: { x: -150, y: -6, rot: -2 },
        socket: SHADOW,
        food: { dy: 0, s: 0.8 },
      },
      {
        id: 'centerpiece',
        label: 'Bowl on the table',
        x: 700,
        y: 500,
        w: 92,
        h: 66,
        open: true,
        socket: 'none',
        food: { dy: 0, s: 0.8 },
      },
    ],
  },

  {
    id: 'bedroom',
    label: 'Bedroom',
    palette: {
      wallTop: '#525873',
      wallBottom: '#373c55',
      sideTop: '#484e67',
      sideBottom: '#31364c',
      floorTop: '#5a4432',
      floorBottom: '#3d2d22',
      trim: '#2c2a3a',
      ceiling: '#434964',
      accent: '#9a76a2',
    },
    chametz: ['cookie', 'donut', 'pretzel', 'cracker'],
    kosher: ['banana', 'apple', 'cheese', 'potato'],
    spots: [
      {
        id: 'bed-pillow',
        label: 'Bed pillow',
        x: 610,
        y: 478,
        w: 118,
        h: 70,
        cover: 'pillow',
        lift: { x: 62, y: -66, rot: 22 },
        socket: SHADOW,
        food: { dy: 4, s: 0.8 },
      },
      {
        id: 'bed-blanket',
        label: 'Blanket',
        x: 812,
        y: 572,
        w: 246,
        h: 92,
        cover: 'blanket',
        lift: { x: -124, y: -44, rot: -8 },
        socket: SHADOW,
        food: { dy: 0, s: 0.8 },
      },
      {
        id: 'nightstand',
        label: 'Nightstand drawer',
        x: 424,
        y: 588,
        w: 96,
        h: 54,
        cover: 'drawer',
        lift: { x: 60, y: 24, rot: 5 },
        socket: CAVITY,
        food: { s: 0.78 },
      },
      {
        id: 'wardrobe',
        label: 'Wardrobe',
        x: 232,
        y: 560,
        w: 154,
        h: 246,
        cover: 'cabinet',
        lift: { x: -10, y: 0, rot: -60, origin: 'left' },
        socket: CAVITY,
        food: { dy: -26, s: 0.8 },
      },
      {
        id: 'slippers',
        label: 'Slippers',
        x: 1070,
        y: 696,
        w: 108,
        h: 58,
        cover: 'slipper',
        lift: { x: 56, y: -44, rot: 22 },
        socket: SHADOW,
        food: { dy: 2, s: 0.72 },
      },
      {
        id: 'nightstand-plate',
        label: 'Plate on the nightstand',
        x: 424,
        y: 500,
        w: 90,
        h: 64,
        open: true,
        socket: 'none',
        food: { dy: 0, s: 0.78 },
      },
    ],
  },

  {
    id: 'playroom',
    label: 'Playroom',
    palette: {
      wallTop: '#42706d',
      wallBottom: '#2d5150',
      sideTop: '#386260',
      sideBottom: '#264645',
      floorTop: '#5e4a36',
      floorBottom: '#403125',
      trim: '#263b39',
      ceiling: '#365c5a',
      accent: '#e0a54b',
    },
    chametz: ['cookie', 'cracker', 'pretzel', 'donut'],
    kosher: ['apple', 'banana', 'grapes', 'carrot'],
    spots: [
      {
        id: 'toy-chest',
        label: 'Toy chest',
        x: 286,
        y: 624,
        w: 226,
        h: 128,
        cover: 'chest',
        lift: { x: -60, y: -56, rot: -12 },
        socket: SHADOW,
        food: { dy: 0, s: 0.82 },
      },
      {
        id: 'shelf-bin',
        label: 'Toy bin on the shelf',
        x: 936,
        y: 456,
        w: 142,
        h: 112,
        cover: 'bin',
        lift: { x: 58, y: -30, rot: 16 },
        socket: SHADOW,
        food: { dy: 2, s: 0.76 },
      },
      {
        id: 'play-table',
        label: 'Plate on the play table',
        x: 574,
        y: 570,
        w: 96,
        h: 66,
        open: true,
        socket: 'none',
        food: { dy: 0, s: 0.8 },
      },
      {
        id: 'beanbag',
        label: 'Beanbag chair',
        x: 846,
        y: 668,
        w: 176,
        h: 104,
        cover: 'beanbag',
        lift: { x: 80, y: -26, rot: 12 },
        socket: SHADOW,
        food: { dy: 4, s: 0.8 },
      },
      {
        id: 'backpack',
        label: 'Backpack',
        x: 678,
        y: 742,
        w: 104,
        h: 120,
        cover: 'backpack',
        lift: { x: 74, y: -36, rot: 20 },
        socket: SHADOW,
        food: { dy: 2, s: 0.74 },
      },
      {
        id: 'play-rug',
        label: 'Play rug',
        x: 500,
        y: 726,
        w: 198,
        h: 62,
        cover: 'rug',
        lift: { x: -110, y: -6, rot: -3 },
        socket: SHADOW,
        food: { dy: 0, s: 0.76 },
      },
    ],
  },

  {
    id: 'laundry',
    label: 'Laundry room',
    palette: {
      wallTop: '#587077',
      wallBottom: '#3b4f56',
      sideTop: '#4b646b',
      sideBottom: '#32454b',
      floorTop: '#514c44',
      floorBottom: '#37332d',
      trim: '#2b3a3f',
      ceiling: '#465b62',
      accent: '#7fb3b8',
    },
    chametz: ['cracker', 'pretzel', 'cookie', 'pita'],
    kosher: ['potato', 'egg', 'cucumber', 'apple'],
    spots: [
      {
        id: 'washer',
        label: 'Washing machine door',
        x: 320,
        y: 548,
        w: 146,
        h: 146,
        cover: 'washer',
        lift: { x: -34, y: 8, rot: -48, origin: 'left' },
        socket: 'drum',
        food: { dy: -4, s: 0.8 },
      },
      {
        id: 'dryer',
        label: 'Dryer door',
        x: 568,
        y: 548,
        w: 146,
        h: 146,
        cover: 'washer',
        lift: { x: 84, y: 4, rot: 48, origin: 'right' },
        socket: 'drum',
        food: { dy: -4, s: 0.8 },
      },
      {
        id: 'laundry-basket',
        label: 'Laundry basket',
        x: 792,
        y: 634,
        w: 154,
        h: 122,
        cover: 'basket',
        lift: { x: 62, y: -46, rot: 16 },
        socket: SHADOW,
        food: { dy: 2, s: 0.8 },
      },
      {
        id: 'shelf-box',
        label: 'Box on the shelf',
        x: 990,
        y: 428,
        w: 136,
        h: 98,
        cover: 'box',
        lift: { x: 24, y: -52, rot: 10 },
        socket: SHADOW,
        food: { dy: 2, s: 0.74 },
      },
      {
        id: 'clothes-pile',
        label: 'Pile of clothes',
        x: 340,
        y: 726,
        w: 186,
        h: 94,
        cover: 'clothes',
        lift: { x: -80, y: -34, rot: -14 },
        socket: SHADOW,
        food: { dy: 0, s: 0.78 },
      },
      {
        id: 'washer-plate',
        label: 'Plate on the washer',
        x: 320,
        y: 376,
        w: 92,
        h: 64,
        open: true,
        socket: 'none',
        food: { dy: 0, s: 0.78 },
      },
    ],
  },

  {
    id: 'hallway',
    label: 'Hallway',
    palette: {
      wallTop: '#6d5948',
      wallBottom: '#4d3e32',
      sideTop: '#5d4a3b',
      sideBottom: '#433329',
      floorTop: '#503a27',
      floorBottom: '#362519',
      trim: '#33251d',
      ceiling: '#52443a',
      accent: '#a97a40',
    },
    chametz: ['pretzel', 'cookie', 'bagel', 'cracker'],
    kosher: ['apple', 'banana', 'grapes', 'carrot'],
    spots: [
      {
        id: 'coat',
        label: 'Hanging coat',
        x: 844,
        y: 516,
        w: 126,
        h: 208,
        cover: 'coat',
        lift: { x: 70, y: -20, rot: 16 },
        socket: SHADOW,
        food: { dy: -4, s: 0.74 },
      },
      {
        id: 'bench',
        label: 'Hall bench seat',
        x: 982,
        y: 566,
        w: 156,
        h: 30,
        cover: 'benchcushion',
        lift: { x: 52, y: -58, rot: 18 },
        socket: SHADOW,
        food: { dy: 0, s: 0.74 },
      },
      {
        id: 'shoe',
        label: 'Shoe by the door',
        x: 292,
        y: 702,
        w: 110,
        h: 62,
        cover: 'shoe',
        lift: { x: -56, y: -40, rot: -20 },
        socket: SHADOW,
        food: { dy: 2, s: 0.72 },
      },
      {
        id: 'umbrella-stand',
        label: 'Umbrella stand',
        x: 690,
        y: 654,
        w: 82,
        h: 128,
        cover: 'umbrella',
        lift: { x: 48, y: -46, rot: 14 },
        socket: SHADOW,
        food: { dy: 2, s: 0.7 },
      },
      {
        id: 'closet',
        label: 'Coat closet',
        x: 220,
        y: 560,
        w: 142,
        h: 232,
        cover: 'cabinet',
        lift: { x: -10, y: 0, rot: -58, origin: 'left' },
        socket: CAVITY,
        food: { dy: -24, s: 0.78 },
      },
      {
        id: 'door-backpack',
        label: 'Backpack by the door',
        x: 402,
        y: 742,
        w: 100,
        h: 116,
        cover: 'backpack',
        lift: { x: -66, y: -34, rot: -18 },
        socket: SHADOW,
        food: { dy: 2, s: 0.72 },
      },
    ],
  },

  {
    id: 'storage',
    label: 'Storage room',
    palette: {
      wallTop: '#57525d',
      wallBottom: '#3b3741',
      sideTop: '#4a4651',
      sideBottom: '#34303a',
      floorTop: '#473a2e',
      floorBottom: '#30261d',
      trim: '#2b242d',
      ceiling: '#443f4a',
      accent: '#9a6b3f',
    },
    chametz: ['cracker', 'bread', 'pita', 'cookie'],
    kosher: ['potato', 'carrot', 'orange', 'egg'],
    spots: [
      {
        id: 'storage-box',
        label: 'Large storage box',
        x: 470,
        y: 700,
        w: 218,
        h: 140,
        cover: 'box',
        lift: { x: -54, y: -104, rot: -16 },
        socket: SHADOW,
        food: { dy: 0, s: 0.82 },
      },
      {
        id: 'suitcase',
        label: 'Old suitcase',
        x: 728,
        y: 716,
        w: 188,
        h: 112,
        cover: 'suitcase',
        lift: { x: 64, y: -64, rot: 12 },
        socket: SHADOW,
        food: { dy: 4, s: 0.8 },
      },
      {
        id: 'crate',
        label: 'Wooden crate',
        x: 966,
        y: 708,
        w: 172,
        h: 120,
        cover: 'crate',
        lift: { x: 36, y: -82, rot: 12 },
        socket: SHADOW,
        food: { dy: 0, s: 0.8 },
      },
      {
        id: 'jar',
        label: 'Jar on the shelf',
        x: 304,
        y: 440,
        w: 66,
        h: 92,
        cover: 'jar',
        lift: { x: -46, y: -46, rot: -18 },
        socket: SHADOW,
        food: { dy: 2, s: 0.66 },
      },
      {
        id: 'rolled-rug',
        label: 'Rolled-up rug',
        x: 236,
        y: 700,
        w: 132,
        h: 66,
        cover: 'rug',
        lift: { x: -66, y: -42, rot: -18 },
        socket: SHADOW,
        food: { dy: 2, s: 0.74 },
      },
      {
        id: 'shelf-snack',
        label: 'Plate on the shelf',
        x: 440,
        y: 370,
        w: 92,
        h: 64,
        open: true,
        socket: 'none',
        food: { dy: 0, s: 0.78 },
      },
    ],
  },

  {
    id: 'garage',
    label: 'Garage',
    palette: {
      wallTop: '#4d545a',
      wallBottom: '#343a40',
      sideTop: '#434a50',
      sideBottom: '#2f3439',
      floorTop: '#4b463f',
      floorBottom: '#33302b',
      trim: '#292d31',
      ceiling: '#3c4247',
      accent: '#c9543f',
    },
    chametz: ['pretzel', 'bread', 'bagel', 'cracker'],
    kosher: ['apple', 'potato', 'carrot', 'cucumber'],
    spots: [
      {
        id: 'toolbox',
        label: 'Toolbox',
        x: 258,
        y: 438,
        w: 160,
        h: 88,
        cover: 'toolbox',
        lift: { x: 40, y: -56, rot: 10 },
        socket: SHADOW,
        food: { dy: 2, s: 0.78 },
      },
      {
        id: 'workbench-drawer',
        label: 'Workbench drawer',
        x: 410,
        y: 562,
        w: 204,
        h: 58,
        cover: 'drawer',
        lift: { x: 145, y: 28, rot: 4 },
        socket: CAVITY,
      },
      {
        id: 'recycle-bin',
        label: 'Recycling bin lid',
        x: 944,
        y: 540,
        w: 178,
        h: 34,
        cover: 'binlid',
        lift: { x: -54, y: -60, rot: -14 },
        socket: SHADOW,
        food: { dy: 38, s: 0.76 },
      },
      {
        id: 'shelf-box',
        label: 'Box on the garage shelf',
        x: 966,
        y: 428,
        w: 142,
        h: 94,
        cover: 'box',
        lift: { x: -36, y: -62, rot: -10 },
        socket: SHADOW,
        food: { dy: 2, s: 0.74 },
      },
      {
        id: 'tall-cabinet',
        label: 'Garage cabinet',
        x: 130,
        y: 552,
        w: 112,
        h: 238,
        cover: 'cabinet',
        lift: { x: -10, y: 0, rot: -58, origin: 'left' },
        socket: CAVITY,
        food: { dy: -26, s: 0.74 },
      },
      {
        id: 'rag',
        label: 'Rag on the floor',
        x: 748,
        y: 736,
        w: 154,
        h: 62,
        cover: 'cloth',
        lift: { x: -85, y: -6, rot: -3 },
        socket: SHADOW,
        food: { dy: 2, s: 0.76 },
      },
      {
        id: 'workbench-plate',
        label: 'Plate on the workbench',
        x: 540,
        y: 430,
        w: 92,
        h: 64,
        open: true,
        socket: 'none',
        food: { dy: 0, s: 0.78 },
      },
    ],
  },

  {
    id: 'car',
    label: 'Car',
    palette: {
      wallTop: '#1b2742',
      wallBottom: '#0f172b',
      sideTop: '#16203a',
      sideBottom: '#0c1324',
      floorTop: '#2b2b2e',
      floorBottom: '#171719',
      trim: '#0b0f1a',
      ceiling: '#141d33',
      accent: '#d0a55a',
    },
    chametz: ['pretzel', 'cookie', 'bagel', 'donut'],
    kosher: ['banana', 'apple', 'grapes', 'cheese'],
    spots: [
      {
        id: 'glovebox',
        label: 'Glovebox',
        x: 392,
        y: 536,
        w: 114,
        h: 54,
        cover: 'drawer',
        lift: { x: -82, y: 24, rot: -6 },
        socket: CAVITY,
        food: { dy: 2, s: 0.72 },
      },
      {
        id: 'front-seat',
        label: 'Front seat',
        x: 612,
        y: 632,
        w: 156,
        h: 58,
        cover: 'seat',
        lift: { x: -64, y: -64, rot: -18 },
        socket: SHADOW,
        // Nudged up onto the cushion and slightly right of the backrest: the
        // food button must not cover the mat's centre hit target below it.
        food: { dx: 22, dy: -20, s: 0.8 },
      },
      {
        id: 'back-seat',
        label: 'Back seat',
        x: 856,
        y: 632,
        w: 156,
        h: 58,
        cover: 'seat',
        lift: { x: 62, y: -62, rot: 18 },
        socket: SHADOW,
        food: { dy: 4, s: 0.8 },
      },
      {
        id: 'console',
        label: 'Centre console',
        x: 748,
        y: 618,
        w: 86,
        h: 66,
        cover: 'armrest',
        lift: { x: 52, y: -54, rot: 14 },
        socket: CAVITY,
        food: { dy: 2, s: 0.68 },
      },
      {
        id: 'floor-mat',
        label: 'Floor mat',
        x: 610,
        y: 646,
        w: 168,
        h: 36,
        cover: 'rug',
        lift: { x: -90, y: -6, rot: -2 },
        socket: SHADOW,
        // Kept clear of the front seat's centre and its food centre; food still
        // rests on the left half of the mat.
        food: { dx: -36, dy: 0, s: 0.72 },
      },
      {
        id: 'trunk',
        label: 'Box in the trunk',
        x: 1034,
        y: 606,
        w: 160,
        h: 104,
        cover: 'box',
        lift: { x: 54, y: -76, rot: 14 },
        socket: CAVITY,
        food: { dy: 6, s: 0.8 },
      },
    ],
  },
]

export const ROOM_BY_ID: Record<RoomId, RoomDef> = Object.fromEntries(
  ROOMS.map((r) => [r.id, r]),
) as Record<RoomId, RoomDef>

export const LAST_ROOM = ROOMS.length

// ---------------------------------------------------------------- dealing

export interface Deal {
  /** Food under/on a spot, or nothing. */
  contents: Record<string, FoodId | null>
  /** The one chametz in this room. */
  chametzSpot: string
}

function shuffled<T>(items: T[]): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

function take<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

/**
 * Shuffle one room's contents. One chametz; two or three pieces of kosher food;
 * everything else empty. Open plates always hold something, so a plate never
 * sits bare on the table.
 */
export function dealRoom(room: RoomDef): Deal {
  const open = room.spots.filter((s) => s.open)
  const closed = room.spots.filter((s) => !s.open)
  // The piece is always hidden under something: part of the search is lifting.
  const chametzSpot = take(closed).id

  const kosherSpots: string[] = open.filter((s) => s.id !== chametzSpot).map((s) => s.id)
  const wanted = 2 + (Math.random() < 0.45 ? 1 : 0)
  for (const s of shuffled(closed)) {
    if (kosherSpots.length >= wanted) break
    if (s.id === chametzSpot) continue
    kosherSpots.push(s.id)
  }

  // Filter, rather than merely trust, the authored pools. The typed pools make
  // a mixed room fail to compile; this keeps a bad runtime value from ever
  // turning into a chametz that the game reads as kosher.
  const chametzFoods = shuffled(room.chametz.filter(isChametz))
  const kosherFoods = shuffled(room.kosher.filter((id) => !isChametz(id)))
  const chametzFood = chametzFoods[0] ?? CHAMETZ_FOODS[0]
  const kosherPool = kosherFoods.length ? kosherFoods : [...KOSHER_FOODS]

  const contents: Record<string, FoodId | null> = {}
  for (const s of room.spots) contents[s.id] = null
  contents[chametzSpot] = chametzFood
  kosherSpots.forEach((id, i) => {
    contents[id] = kosherPool[i % kosherPool.length]
  })

  assertDeal(room, { contents, chametzSpot })
  return { contents, chametzSpot }
}

/** Fail loudly in development if a room pool ever stops matching the deal. */
function assertDeal(room: RoomDef, deal: Deal) {
  const filled = Object.entries(deal.contents).filter(([, food]) => food != null)
  const found = filled.filter(([, food]) => isChametz(food as FoodId))
  if (found.length !== 1) {
    throw new Error(`Pesach: ${room.id} dealt ${found.length} chametz foods`)
  }
  if (deal.contents[deal.chametzSpot] !== found[0][1]) {
    throw new Error(`Pesach: ${room.id} placed chametz outside its chametz spot`)
  }
  for (const [spotId, food] of filled) {
    if (!FOODS[food as FoodId]) {
      throw new Error(`Pesach: ${room.id} dealt unknown food ${String(food)} at ${spotId}`)
    }
  }
}

/**
 * Validate the authored data once at module load. This is deliberately a hard
 * failure: a room with no chametz to find would otherwise become a dead end.
 */
function assertRoomPools() {
  for (const room of ROOMS) {
    if (!room.chametz.length) throw new Error(`Pesach: ${room.id} has no chametz`)
    if (!room.kosher.length) throw new Error(`Pesach: ${room.id} has no kosher food`)
    for (const food of room.chametz) {
      if (!isChametz(food)) throw new Error(`Pesach: ${room.id} lists ${food} as chametz`)
    }
    for (const food of room.kosher) {
      if (isChametz(food)) throw new Error(`Pesach: ${room.id} lists ${food} as kosher`)
    }
  }
}
assertRoomPools()

/** The candle's reach, in stage units. */
export const LIGHT_RADIUS = 188

/** Where the candle starts each search: between the couch cushions, over the table. */
export const START_LIGHT = { x: 500, y: 540 }

/** Where the home-card preview keeps its light. */
export const PREVIEW_LIGHT = { x: 690, y: 450 }
