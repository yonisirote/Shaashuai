import type { Item } from '../game/items'

/**
 * Flat-vector illustrations of every yard object, drawn as the thing itself
 * rather than an icon. 112x84 viewBox, thick warm outline, two or three flat
 * fills — cheap to replace with commissioned art later, one file to swap.
 */

const OUT = '#3a2a1d'

const line = {
  stroke: OUT,
  strokeWidth: 2.5,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
}

function Shadow() {
  return <ellipse cx="56" cy="77" rx="33" ry="5.5" fill="rgba(0,0,0,.14)" />
}

/**
 * A palm frond is a single curved spine with dozens of narrow leaflets. Drawing
 * the leaflets from the spine (instead of a few broad leaves) is what separates
 * "palm" from "random fern" at 60px wide.
 */
const PALM_LEAFLETS = (() => {
  const leaflets: { d: string; tone: 0 | 1 }[] = []
  const p0 = { x: 8, y: 74 }
  const p1 = { x: 54, y: 46 }
  const p2 = { x: 106, y: 10 }
  for (let i = 1; i <= 14; i++) {
    const t = i / 15
    const mt = 1 - t
    const x = mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x
    const y = mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y
    const dx = 2 * mt * (p1.x - p0.x) + 2 * t * (p2.x - p1.x)
    const dy = 2 * mt * (p1.y - p0.y) + 2 * t * (p2.y - p1.y)
    const angle = Math.atan2(dy, dx)
    // Longest leaflets mid-frond, short at the base and the tip.
    const len = 10 + 22 * Math.sin(Math.PI * t * 0.92)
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

/** Needle clusters along the pine branch, computed once. */
const PINE_NEEDLES = (() => {
  const needles: string[] = []
  for (let i = 0; i < 9; i++) {
    const t = 0.08 + i * 0.105
    const x = 12 + t * 88
    const y = 66 - t * 22
    for (let n = -2; n <= 2; n++) {
      const spread = n * 0.22
      const len = 12 - Math.abs(n) * 1.6
      const ex = x + Math.cos(-1.1 + spread) * len
      const ey = y + Math.sin(-1.1 + spread) * len
      needles.push(`M${x.toFixed(1)},${y.toFixed(1)} L${ex.toFixed(1)},${ey.toFixed(1)}`)
      needles.push(`M${x.toFixed(1)},${y.toFixed(1)} L${(x + Math.cos(1.5 + spread) * len).toFixed(1)},${(y + Math.sin(1.5 + spread) * len).toFixed(1)}`)
    }
  }
  return needles.join(' ')
})()

export function ItemArt({ item }: { item: Item }) {
  return (
    <svg viewBox="0 0 112 84" width="112" height="84" style={{ overflow: 'visible' }}>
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
          <path d="M8,74 Q54,46 106,10" stroke="#6b4a2a" strokeWidth={3.5} fill="none" />
          {PALM_LEAFLETS.map((leaf, i) => (
            <path
              key={i}
              d={leaf.d}
              fill="none"
              stroke={leaf.tone ? '#3f8a37' : '#5aa64a'}
              strokeWidth={3.4}
            />
          ))}
        </g>
      )

    case 'bamboo':
      return (
        <g {...line}>
          <g transform="rotate(-13 56 42)">
            <rect x="6" y="20" width="100" height="11" rx="5.5" fill="#c6d37a" />
            <path d="M36,20 V31 M72,20 V31" stroke="#8f9f4a" strokeWidth={2.5} />
          </g>
          <g transform="rotate(-4 56 42)">
            <rect x="6" y="35" width="100" height="11" rx="5.5" fill="#aec05f" />
            <path d="M28,35 V46 M64,35 V46" stroke="#82923f" strokeWidth={2.5} />
          </g>
          <g transform="rotate(6 56 42)">
            <rect x="6" y="50" width="100" height="11" rx="5.5" fill="#c6d37a" />
            <path d="M40,50 V61 M78,50 V61" stroke="#8f9f4a" strokeWidth={2.5} />
          </g>
          <g transform="rotate(15 56 42)">
            <rect x="10" y="64" width="94" height="10" rx="5" fill="#9cb04e" />
          </g>
        </g>
      )

    case 'pine':
      return (
        <g {...line}>
          <path d="M10,68 Q54,56 102,44" stroke="#6b4a2a" strokeWidth={4} fill="none" />
          <g stroke="#2f7a45" strokeWidth={2.2} strokeLinecap="round" fill="none">
            <path d={PINE_NEEDLES} />
          </g>
        </g>
      )

    case 'mat':
      return (
        <g {...line}>
          {/* A reed mat: alternating reeds with three cords binding them. The
              strong horizontal stripes keep it from reading as canvas. */}
          <polygon points="10,32 96,18 104,56 18,72" fill="#dcc38a" />
          {Array.from({ length: 13 }, (_, i) => {
            const t = 0.06 + i * 0.073
            return (
              <line
                key={`r${i}`}
                x1={10 + 8 * t}
                y1={32 + 40 * t}
                x2={96 + 8 * t}
                y2={18 + 38 * t}
                stroke={i % 2 ? '#c8a96a' : '#efdcae'}
                strokeWidth={2.4}
                strokeLinecap="butt"
              />
            )
          })}
          {[0.22, 0.5, 0.78].map((u) => (
            <line
              key={`c${u}`}
              x1={10 + 86 * u}
              y1={32 - 14 * u}
              x2={18 + 86 * u}
              y2={72 - 16 * u}
              stroke="#a8793f"
              strokeWidth={3.2}
              strokeLinecap="round"
            />
          ))}
          <polygon points="10,32 96,18 104,56 18,72" fill="none" strokeWidth={3} />
        </g>
      )

    case 'wood-panels':
      return (
        <g {...line}>
          <g transform="rotate(-8 56 30)">
            <rect x="8" y="18" width="96" height="18" rx="3" fill="#d8a463" />
            <path d="M18,28 Q48,22 92,28" stroke="#b07a3e" strokeWidth={2} fill="none" />
          </g>
          <g transform="rotate(1 56 50)">
            <rect x="8" y="40" width="96" height="18" rx="3" fill="#c98a4b" />
            <path d="M16,50 Q50,44 94,50" stroke="#a06e33" strokeWidth={2} fill="none" />
          </g>
          <g transform="rotate(9 56 68)">
            <rect x="10" y="62" width="94" height="18" rx="3" fill="#bb7c40" />
            <circle cx="24" cy="70" r="2.2" fill="#7a5327" stroke="none" />
            <circle cx="90" cy="70" r="2.2" fill="#7a5327" stroke="none" />
          </g>
        </g>
      )

    case 'stone':
      return (
        <g {...line}>
          <rect x="12" y="46" width="40" height="26" rx="4" fill="#b9c0c8" />
          <rect x="56" y="50" width="38" height="22" rx="4" fill="#a3acb6" />
          <rect x="28" y="24" width="42" height="26" rx="4" fill="#ccd3da" />
          <rect x="74" y="28" width="26" height="20" rx="3" fill="#b9c0c8" />
        </g>
      )

    case 'canvas':
      return (
        <g {...line}>
          {/* A taut canvas panel laced down with rope. The rope X and the four
              corner grommets are the "tied" tell; without them a beige
              rectangle is indistinguishable from a scroll. */}
          <path d="M10,18 L102,14 L100,66 L12,70 Z" fill="#f2e6c6" />
          <path
            d="M15,23 L97,19 L95,61 L17,65 Z"
            fill="none"
            stroke="#ddcaa0"
            strokeWidth={1.6}
            strokeDasharray="4 3"
          />
          <path d="M36,21 Q40,42 38,67" stroke="#e6d6b2" strokeWidth={2} fill="none" />
          <path d="M72,19 Q76,40 74,65" stroke="#e6d6b2" strokeWidth={2} fill="none" />
          {[
            [15, 23],
            [97, 19],
            [95, 61],
            [17, 65],
          ].map(([gx, gy]) => (
            <g key={`${gx}-${gy}`}>
              <circle cx={gx} cy={gy} r="5" fill="#d7dee6" />
              <circle cx={gx} cy={gy} r="5" fill="none" stroke="#6e7c8a" strokeWidth={1.4} />
              <circle cx={gx} cy={gy} r="2.2" fill="#b8a071" />
            </g>
          ))}
          <path d="M15,23 L95,61 M97,19 L17,65" stroke="#c69a5e" strokeWidth={4.2} strokeLinecap="round" />
          <circle cx="56" cy="42" r="5" fill="#c69a5e" />
          <path d="M56,47 q3,6 -1,9" stroke="#c69a5e" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        </g>
      )

    case 'loose-sheet':
      return (
        <g {...line}>
          {/* A bedsheet on a clothesline, one corner caught by the wind. The
              rope and pegs are what make "sheet" readable at a glance. */}
          <path d="M0,17 Q56,28 112,10" stroke="#9c7a52" strokeWidth={2.5} fill="none" />
          {/* a rectangle of cloth with a sagging hem: what a sheet on a line
              actually looks like, as opposed to a rounded sack */}
          <path
            d="M21,24 C40,28 72,23 91,18 L92,62 C70,68 42,70 22,66 Z"
            fill="#fbfbfd"
          />
          <path d="M23,60 C44,64 70,62 91,56" stroke="#e2e2ec" strokeWidth={2.2} fill="none" />
          <path d="M40,28 Q46,46 40,66" stroke="#dcdce6" strokeWidth={2.5} fill="none" />
          <path d="M62,25 Q68,46 62,65" stroke="#dcdce6" strokeWidth={2.5} fill="none" />
          <path d="M30,29 Q34,46 30,66" stroke="#e7e7ef" strokeWidth={2} fill="none" />
          <path d="M82,22 Q86,44 83,63" stroke="#e7e7ef" strokeWidth={2} fill="none" />
          <g fill="#d8a463">
            <rect x="40" y="16" width="6" height="14" rx="2.5" />
            <rect x="68" y="14" width="6" height="14" rx="2.5" />
          </g>
          {/* wind */}
          <path d="M100,30 q7,-6 12,-3" stroke="#9db8cc" strokeWidth={2} fill="none" strokeLinecap="round" />
          <path d="M104,60 q8,2 10,-4" stroke="#9db8cc" strokeWidth={2} fill="none" strokeLinecap="round" />
        </g>
      )

    case 'hole':
      return (
        <g {...line}>
          {/* A real hole: the cut-out is evenodd, so the grass shows through. */}
          <path
            d="M10,20 H102 V68 H10 Z M40,34 L48,24 L58,22 L66,30 L68,42 L60,52 L49,54 L41,46 Z"
            fillRule="evenodd"
            fill="#c98a4b"
          />
          <path d="M10,28 H38 M70,28 H102 M10,58 H42 M60,58 H102" stroke="#b07a3e" strokeWidth={2} />
          <path
            d="M40,34 L48,24 L58,22 L66,30 L68,42 L60,52 L49,54 L41,46 Z"
            fill="none"
            stroke="#8a5a2b"
            strokeWidth={2.5}
          />
        </g>
      )

    case 'tarp':
      return (
        <g {...line}>
          {/* A tarp rolled up, with a skirt of it unrolled in front. A flat
              blue sheet reads as a blue mat at this size; a long roll with a
              spiral end reads as a roll at any size. */}
          <path
            d="M12,44 L100,38 L104,58 C95,66 86,61 78,67 C68,74 54,70 44,72 C32,74 21,69 12,65 Z"
            fill="#4a92d9"
          />
          <path
            d="M13,62 C30,68 52,66 70,70 C82,73 92,64 102,57"
            fill="none"
            stroke="#dbe9f7"
            strokeWidth={2.2}
          />
          {[
            [26, 65],
            [64, 68],
          ].map(([gx, gy]) => (
            <g key={`${gx}-${gy}`}>
              <circle cx={gx} cy={gy} r="4.4" fill="#d7dee6" />
              <circle cx={gx} cy={gy} r="4.4" fill="none" stroke="#6e7c8a" strokeWidth={1.3} />
              <circle cx={gx} cy={gy} r="1.9" fill="#2c639f" />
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

    case 'metal':
      return (
        <g {...line}>
          <g transform="rotate(-6 56 42)">
            <rect x="8" y="20" width="96" height="52" rx="2" fill="#cbd2da" />
            {Array.from({ length: 8 }, (_, i) => (
              <rect key={i} x={12 + i * 12} y="20" width="5" height="52" fill="#a9b3bf" stroke="none" />
            ))}
            <path d="M8,26 H104" stroke="#eef2f6" strokeWidth={3} />
          </g>
        </g>
      )

    case 'board':
      return (
        <g {...line}>
          {/* One wide sheet of pale plywood, not a plank: the exposed sawn edge
              with its ply layers is what makes it read as a big flat board. */}
          <polygon points="4,30 100,24 106,50 10,56" fill="#e7cfa2" />
          <polygon points="10,56 106,50 105,61 11,67" fill="#b98f57" />
          <path d="M11,58 L105,52 M11,63 L105,57" stroke="#96703e" strokeWidth={1.6} opacity=".75" />
          <path d="M12,35 Q54,29 98,27" stroke="#c9a266" strokeWidth={2.4} fill="none" />
          <path d="M12,44 Q56,38 102,34" stroke="#c9a266" strokeWidth={2.4} fill="none" />
          <path d="M20,52 Q50,48 88,45" stroke="#c9a266" strokeWidth={1.8} fill="none" />
          <ellipse cx="62" cy="41" rx="7" ry="2.4" fill="none" stroke="#c9a266" strokeWidth={1.8} />
          <circle cx="18" cy="33" r="2" fill="#8a6a45" stroke="none" />
          <circle cx="95" cy="29" r="2" fill="#8a6a45" stroke="none" />
        </g>
      )

    default:
      return null
  }
}
