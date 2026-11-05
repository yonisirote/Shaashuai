import type { Item } from '../game/items'

/**
 * Flat-vector illustrations of every yard object.
 *
 * The rule for this file: a child must recognise the object from its silhouette
 * alone at roughly 120px wide. So each drawing is one bold shape, at most two
 * shades, and a single "tell" (the spiral end of the tarp, the tape on the box).
 * If a detail does not help identification, it does not belong here.
 *
 * 112x84 viewBox; the wrapper scales it up to ITEM_SIZE.
 */

const OUT = '#3a2a1d'

const line = {
  stroke: OUT,
  strokeWidth: 3,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
}

function Shadow() {
  return <ellipse cx="56" cy="78" rx="34" ry="5" fill="rgba(0,0,0,.14)" />
}

/** Broad leaflets along a palm spine, computed once. */
const PALM_LEAFLETS = (() => {
  const leaflets: { d: string; tone: 0 | 1 }[] = []
  const p0 = { x: 8, y: 74 }
  const p1 = { x: 54, y: 46 }
  const p2 = { x: 106, y: 10 }
  for (let i = 1; i <= 12; i++) {
    const t = i / 13
    const mt = 1 - t
    const x = mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x
    const y = mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y
    const dx = 2 * mt * (p1.x - p0.x) + 2 * t * (p2.x - p1.x)
    const dy = 2 * mt * (p1.y - p0.y) + 2 * t * (p2.y - p1.y)
    const angle = Math.atan2(dy, dx)
    const len = 12 + 22 * Math.sin(Math.PI * t * 0.92)
    for (const side of [-1, 1]) {
      const a = angle + side * 0.95
      const ex = x + Math.cos(a) * len
      const ey = y + Math.sin(a) * len
      const mx = x + Math.cos(a - side * 0.2) * len * 0.55
      const my = y + Math.sin(a - side * 0.2) * len * 0.55
      leaflets.push({
        d: `M${x.toFixed(1)},${y.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`,
        tone: ((i + (side > 0 ? 1 : 0)) % 2) as 0 | 1,
      })
    }
  }
  return leaflets
})()

/** Pine is a dense dark fan of needles, the opposite of the palm's broad leaves. */
function needleFan(x0: number, y0: number, x1: number, y1: number, count: number) {
  const needles: string[] = []
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count
    const x = x0 + (x1 - x0) * t
    const y = y0 + (y1 - y0) * t
    for (let n = 0; n < 9; n++) {
      const a = -2.6 + n * 0.26
      const len = 15 - Math.abs(n - 4) * 1.3
      needles.push(
        `M${x.toFixed(1)},${y.toFixed(1)} L${(x + Math.cos(a) * len).toFixed(1)},${(y + Math.sin(a) * len).toFixed(1)}`,
      )
    }
  }
  return needles.join(' ')
}

const PINE_TOP = needleFan(10, 70, 104, 46, 5)
const PINE_SIDE = needleFan(58, 60, 94, 24, 3)

export function ItemArt({ item }: { item: Item }) {
  return (
    <svg viewBox="0 0 112 84" width="100%" height="100%" style={{ overflow: 'visible' }}>
      <Shadow />
      {render(item.id)}
    </svg>
  )
}

function render(id: string) {
  switch (id) {
    case 'palm':
      return (
        <g {...line}>
          <path d="M8,74 Q54,46 106,10" stroke="#6b4a2a" strokeWidth={4} fill="none" />
          {PALM_LEAFLETS.map((leaf, i) => (
            <path
              key={i}
              d={leaf.d}
              fill="none"
              stroke={leaf.tone ? '#3f8a37' : '#5aa64a'}
              strokeWidth={3.6}
            />
          ))}
        </g>
      )

    case 'bamboo':
      return (
        <g {...line}>
          <g transform="rotate(-12 56 42)">
            <rect x="6" y="18" width="100" height="12" rx="6" fill="#c6d37a" />
            <path d="M36,18 V30 M72,18 V30" stroke="#8fa04a" strokeWidth={2.5} />
          </g>
          <g transform="rotate(-3 56 42)">
            <rect x="6" y="34" width="100" height="12" rx="6" fill="#aec05f" />
            <path d="M28,34 V46 M64,34 V46" stroke="#82923f" strokeWidth={2.5} />
          </g>
          <g transform="rotate(7 56 42)">
            <rect x="6" y="50" width="100" height="12" rx="6" fill="#c6d37a" />
            <path d="M40,50 V62 M78,50 V62" stroke="#8fa04a" strokeWidth={2.5} />
          </g>
          <g transform="rotate(17 56 42)">
            <rect x="10" y="64" width="94" height="11" rx="5.5" fill="#9cb04e" />
          </g>
        </g>
      )

    case 'pine':
      return (
        <g {...line}>
          <path d="M8,72 Q56,60 106,44" stroke="#6b4a2a" strokeWidth={5} fill="none" />
          <path d="M58,62 Q76,40 94,24" stroke="#6b4a2a" strokeWidth={4} fill="none" />
          <path d={PINE_TOP} stroke="#2f7a45" strokeWidth={3.2} fill="none" />
          <path d={PINE_SIDE} stroke="#2f7a45" strokeWidth={3.2} fill="none" />
        </g>
      )

    case 'log':
      return (
        <g {...line}>
          {/* A cut log: bark cylinder plus a pale end-grain disc. The rings are
              what say "tree" rather than "brown cylinder". */}
          <g transform="rotate(-7 56 44)">
            <rect x="10" y="28" width="86" height="36" rx="18" fill="#8a5f34" />
            <ellipse cx="96" cy="46" rx="10" ry="18" fill="#d9b077" />
            <ellipse cx="96" cy="46" rx="6" ry="11" fill="none" stroke="#b98f57" strokeWidth={2} />
            <circle cx="96" cy="46" r="2.2" fill="#b98f57" stroke="none" />
            <path d="M20,38 Q42,34 64,38 M20,50 Q42,46 64,50" stroke="#6f4a28" strokeWidth={2.4} fill="none" />
            <path d="M26,58 Q44,54 58,57" stroke="#6f4a28" strokeWidth={2} fill="none" />
          </g>
        </g>
      )

    case 'wood-panels':
      return (
        <g {...line}>
          <g transform="rotate(-8 56 30)">
            <rect x="8" y="18" width="96" height="18" rx="3" fill="#d8a463" />
            <path d="M18,28 Q52,22 92,27" stroke="#b07a3e" strokeWidth={2} fill="none" />
          </g>
          <g transform="rotate(1 56 50)">
            <rect x="8" y="40" width="96" height="18" rx="3" fill="#c98a4b" />
            <path d="M16,50 Q50,44 94,50" stroke="#a06e33" strokeWidth={2} fill="none" />
          </g>
          <g transform="rotate(9 56 68)">
            <rect x="10" y="62" width="94" height="17" rx="3" fill="#bb7c40" />
            <circle cx="24" cy="70" r="2.4" fill="#7a5327" stroke="none" />
            <circle cx="90" cy="70" r="2.4" fill="#7a5327" stroke="none" />
          </g>
        </g>
      )

    case 'stone':
      return (
        <g {...line}>
          <rect x="12" y="46" width="40" height="26" rx="5" fill="#b9c0c8" />
          <rect x="56" y="50" width="38" height="22" rx="5" fill="#a3acb6" />
          <rect x="28" y="24" width="42" height="26" rx="5" fill="#ccd3da" />
          <rect x="74" y="28" width="26" height="20" rx="4" fill="#b9c0c8" />
          <path d="M36,34 L46,32 M84,36 L92,35" stroke="#98a2ad" strokeWidth={2} fill="none" />
        </g>
      )

    case 'metal':
      return (
        <g {...line}>
          {/* Corrugated sheet: alternating light and dark ribs are the whole
              tell. Cool silver is the only cold colour in the yard. */}
          <g transform="rotate(-6 56 42)">
            <rect x="8" y="18" width="96" height="52" rx="2" fill="#b9c6d2" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={13 + i * 19}
                y="18"
                width="8"
                height="52"
                fill={i % 2 ? '#98a8b8' : '#dbe4ec'}
                stroke="none"
              />
            ))}
            <path d="M8,23 H104" stroke="#eef3f8" strokeWidth={3} />
            <circle cx="13" cy="65" r="2.2" fill="#7a8a99" stroke="none" />
            <circle cx="99" cy="65" r="2.2" fill="#7a8a99" stroke="none" />
          </g>
        </g>
      )

    case 'board':
      return (
        <g {...line}>
          {/* One wide sheet of pale plywood, not a plank: the exposed sawn edge
              is what makes it read as a big flat board. */}
          <polygon points="4,30 100,24 106,50 10,56" fill="#e7cfa2" />
          <polygon points="10,56 106,50 105,61 11,67" fill="#b98f57" />
          <path d="M11,58 L105,52 M11,63 L105,57" stroke="#96703e" strokeWidth={2} opacity=".8" />
          <path d="M12,35 Q54,29 98,27" stroke="#c9a266" strokeWidth={2.4} fill="none" />
          <path d="M12,44 Q56,38 102,34" stroke="#c9a266" strokeWidth={2.4} fill="none" />
          <circle cx="18" cy="33" r="2.2" fill="#8a6a45" stroke="none" />
          <circle cx="95" cy="29" r="2.2" fill="#8a6a45" stroke="none" />
        </g>
      )

    case 'tarp':
      return (
        <g {...line}>
          {/* A tarp rolled up. A flat blue sheet reads as a blue mat at this
              size; a roll with a spiral end reads at any size. */}
          <path
            d="M12,44 L100,38 L104,58 C95,66 86,61 78,67 C68,74 54,70 44,72 C32,74 21,69 12,65 Z"
            fill="#4a92d9"
          />
          <path d="M13,62 C30,68 52,66 70,70 C82,73 92,64 102,57" fill="none" stroke="#dbe9f7" strokeWidth={2.4} />
          {[
            [26, 65],
            [64, 68],
          ].map(([gx, gy]) => (
            <g key={`${gx}-${gy}`}>
              <circle cx={gx} cy={gy} r="4.6" fill="#d7dee6" />
              <circle cx={gx} cy={gy} r="4.6" fill="none" stroke="#6e7c8a" strokeWidth={1.4} />
              <circle cx={gx} cy={gy} r="2" fill="#2c639f" />
            </g>
          ))}
          <g transform="rotate(-4 55 38)">
            <rect x="6" y="26" width="98" height="24" rx="12" fill="#4a92d9" />
            <ellipse cx="17" cy="38" rx="9" ry="12" fill="#66a9e6" />
            <path d="M17,31 a7,7 0 1 1 0,14" fill="none" stroke="#3a7cc0" strokeWidth={2} />
            <path d="M30,32 H82" stroke="#9cc9f2" strokeWidth={3} strokeLinecap="round" />
          </g>
        </g>
      )

    case 'box':
      return (
        <g {...line}>
          {/* A closed cardboard box with tape. No other object is tan, square
              and taped, so the silhouette carries it even at a glance. */}
          <g transform="rotate(-4 56 50)">
            <polygon points="22,42 40,28 98,28 80,42" fill="#dcb47c" />
            <polygon points="80,42 98,28 98,62 80,76" fill="#a9763d" />
            <rect x="22" y="42" width="58" height="34" fill="#c99a5e" />
            <polygon points="48,42 56,42 74,28 66,28" fill="#efe3c8" />
            <rect x="48" y="42" width="8" height="34" fill="#efe3c8" />
            <path d="M22,42 H80" stroke="#a9763d" strokeWidth={2} />
          </g>
        </g>
      )

    default:
      return null
  }
}
