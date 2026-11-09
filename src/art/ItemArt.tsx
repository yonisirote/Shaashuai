import type { Item } from '../game/items'

const OUT = '#3a2a1d'

const line = {
  stroke: OUT,
  strokeWidth: 2.6,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
}

function Shadow() {
  return <ellipse cx="56" cy="79" rx="38" ry="5.5" fill="rgba(0,0,0,.16)" />
}

/** Filled, pointed palm leaflet blades along the arched spine. */
const PALM_BLADES = (() => {
  const blades: { d: string; fill: string }[] = []
  const p0 = { x: 10, y: 74 }
  const p1 = { x: 52, y: 42 }
  const p2 = { x: 104, y: 12 }
  for (let i = 1; i <= 11; i++) {
    const t = i / 12
    const mt = 1 - t
    const x = mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x
    const y = mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y
    const dx = 2 * mt * (p1.x - p0.x) + 2 * t * (p2.x - p1.x)
    const dy = 2 * mt * (p1.y - p0.y) + 2 * t * (p2.y - p1.y)
    const angle = Math.atan2(dy, dx)
    const len = 13 + 22 * Math.sin(Math.PI * t * 0.92)
    for (const side of [-1, 1]) {
      const a = angle + side * 0.92
      const tipX = x + Math.cos(a) * len
      const tipY = y + Math.sin(a) * len
      const c1x = x + Math.cos(a - side * 0.28) * len * 0.58
      const c1y = y + Math.sin(a - side * 0.28) * len * 0.58
      const c2x = x + Math.cos(a + side * 0.18) * len * 0.52
      const c2y = y + Math.sin(a + side * 0.18) * len * 0.52
      blades.push({
        d: `M${x.toFixed(1)},${y.toFixed(1)} Q${c1x.toFixed(1)},${c1y.toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)} Q${c2x.toFixed(1)},${c2y.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)} Z`,
        fill: (i + (side > 0 ? 1 : 0)) % 2 ? '#3f9138' : '#63b84c',
      })
    }
  }
  return blades
})()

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
        <g {...line} strokeWidth={2.2} transform="translate(-4 -4) scale(1.08)">
          {PALM_BLADES.map((b, i) => (
            <path key={i} d={b.d} fill={b.fill} />
          ))}
          <path d="M8,76 Q52,42 105,11" stroke="#8c5e2a" strokeWidth={5} fill="none" />
          <path d="M8,76 Q52,42 105,11" stroke="#c49347" strokeWidth={2} fill="none" />
        </g>
      )

    case 'bamboo':
      return (
        <g {...line}>
          {[
            { rot: -11, y: 17, fill: '#b7cf57', hi: '#d7e883' },
            { rot: -3, y: 31, fill: '#9db844', hi: '#c3d96c' },
            { rot: 6, y: 45, fill: '#b7cf57', hi: '#d7e883' },
            { rot: 14, y: 58, fill: '#8ca638', hi: '#b2c95b' },
          ].map((c, idx) => (
            <g key={idx} transform={`rotate(${c.rot} 56 42)`}>
              <rect x="8" y={c.y} width="94" height="12" rx="6" fill={c.fill} />
              <path d={`M14,${c.y + 3} H94`} stroke={c.hi} strokeWidth={2.2} />
              <ellipse cx="100" cy={c.y + 6} rx="3.2" ry="5.5" fill="#4f631c" />
              <path d={`M36,${c.y - 1} V${c.y + 13} M70,${c.y - 1} V${c.y + 13}`} stroke="#6f8728" strokeWidth={3.2} />
            </g>
          ))}
          {/* Twine lashing */}
          <rect x="48" y="16" width="12" height="54" rx="4" fill="#c89654" />
          <path d="M48,26 L60,36 M48,40 L60,50 M60,26 L48,36" stroke="#8f6229" strokeWidth={2.2} />
        </g>
      )

    case 'pine':
      return (
        <g {...line}>
          {/* Needles fanning on both sides of the woody bough */}
          {[
            [22, 58],
            [42, 48],
            [62, 39],
            [82, 30],
            [56, 22],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <path
                d={`M${cx},${cy} l-14,-12 l6,12 l-16,-4 l10,9 l-14,4 l14,3 l-8,10 l15,-3 l-2,12 l10,-10 l8,11 l1,-13 l13,6 l-6,-11 l14,-2 l-12,-7 l10,-9 l-14,3 l3,-13 Z`}
                fill={idx % 2 ? '#2e7d3b' : '#439c4f'}
              />
            </g>
          ))}
          {/* Main woody branch */}
          <path d="M8,68 Q52,46 98,24" stroke="#754924" strokeWidth={6} fill="none" />
          <path d="M48,48 Q56,30 68,18" stroke="#754924" strokeWidth={4.5} fill="none" />
          {/* Two hanging brown pinecones */}
          {[
            { x: 42, y: 58 },
            { x: 72, y: 46 },
          ].map((p, idx) => (
            <g key={idx} transform={`translate(${p.x} ${p.y})`}>
              <ellipse cx="0" cy="8" rx="9" ry="12" fill="#8c5428" />
              <path d="M-7,4 Q0,9 7,4 M-8,9 Q0,14 8,9 M-6,14 Q0,18 6,14" stroke="#593214" strokeWidth={2.2} fill="none" />
              <ellipse cx="-2" cy="4" rx="3" ry="2" fill="#b87844" stroke="none" />
            </g>
          ))}
        </g>
      )

    case 'log':
      return (
        <g {...line}>
          <g transform="rotate(-6 56 48)">
            {/* Cylindrical bark body */}
            <path d="M14,30 H92 A12,18 0 0 1 92,66 H14 A10,18 0 0 1 14,30 Z" fill="#8a582c" />
            <path d="M16,35 H84" stroke="#a87240" strokeWidth={3} />
            <path d="M22,45 Q46,41 76,46 M18,55 Q48,52 80,56" stroke="#5e3a1a" strokeWidth={2.4} fill="none" />
            {/* Cut wood-ring face */}
            <ellipse cx="92" cy="48" rx="11" ry="18" fill="#e6c28b" />
            <ellipse cx="92" cy="48" rx="7" ry="11.5" fill="none" stroke="#b8894f" strokeWidth={2} />
            <ellipse cx="92" cy="48" rx="3" ry="5" fill="#9c6c36" stroke="none" />
            <path d="M92,48 L99,36" stroke="#7a5022" strokeWidth={1.8} />
            {/* Branch stub knot + pointed green leaf so it clearly reads as a cut tree log */}
            <path d="M44,32 L50,18 L58,31 Z" fill="#754924" />
            <ellipse cx="50" cy="18" rx="4.5" ry="2.2" fill="#d9b077" />
            <path d="M53,22 C62,8 80,10 74,24 C68,30 57,27 53,22 Z" fill="#5ec248" />
            <path d="M55,22 L70,17" stroke="#2e7320" strokeWidth={1.8} />
          </g>
        </g>
      )

    case 'wood-panels':
      return (
        <g {...line}>
          {/* Assembled 4-plank wooden fence/wall panel with cross-battens */}
          <g transform="rotate(-4 56 44)">
            {[0, 1, 2, 3].map((i) => (
              <rect
                key={i}
                x={14 + i * 21}
                y="12"
                width="21"
                height="62"
                rx="2"
                fill={i % 2 ? '#c98847' : '#dc9b57'}
              />
            ))}
            {/* Cross-battens holding the wall together */}
            <rect x="10" y="24" width="92" height="10" rx="2" fill="#a86b32" />
            <rect x="10" y="52" width="92" height="10" rx="2" fill="#a86b32" />
            {[24, 45, 66, 87].map((nx) => (
              <g key={nx} fill="#d8e0e8" stroke="#525c66" strokeWidth={1.4}>
                <circle cx={nx} cy="29" r="2.3" />
                <circle cx={nx} cy="57" r="2.3" />
              </g>
            ))}
          </g>
        </g>
      )

    case 'stone':
      return (
        <g {...line}>
          {/* Heavy grey fieldstone boulders & cut blocks stacked into a wall course */}
          <rect x="8" y="46" width="46" height="26" rx="8" fill="#9aa4b0" />
          <path d="M14,52 H46" stroke="#c5cdd6" strokeWidth={3} />
          <rect x="56" y="48" width="48" height="24" rx="8" fill="#87929e" />
          <path d="M62,54 H96" stroke="#b2bcc7" strokeWidth={3} />
          <rect x="18" y="24" width="42" height="24" rx="7" fill="#b4bec9" />
          <path d="M24,30 H52" stroke="#dce3eb" strokeWidth={3} />
          <rect x="62" y="26" width="34" height="22" rx="7" fill="#a2acb8" />
          <path d="M68,32 H88" stroke="#cad2dc" strokeWidth={2.6} />
          <path d="M30,60 L38,57 M76,62 L86,59" stroke="#68727d" strokeWidth={2} />
        </g>
      )

    case 'bricks':
      return (
        <g {...line}>
          {/* Classic terracotta red clay bricks with 3 holes on top */}
          {[
            { x: 10, y: 42 },
            { x: 54, y: 44 },
            { x: 30, y: 18 },
          ].map((b, idx) => (
            <g key={idx} transform={`translate(${b.x} ${b.y})`}>
              {/* Top face */}
              <polygon points="0,10 14,0 48,0 34,10" fill="#e07050" />
              {/* Front face */}
              <rect x="0" y="10" width="34" height="18" fill="#c44d31" />
              {/* Side face */}
              <polygon points="34,10 48,0 48,18 34,28" fill="#9c3820" />
              {/* 3 brick core holes */}
              {[13, 24, 35].map((hx) => (
                <ellipse key={hx} cx={hx} cy="5" rx="3.2" ry="1.8" fill="#7a2814" stroke="none" />
              ))}
            </g>
          ))}
        </g>
      )

    case 'metal':
      return (
        <g {...line}>
          {/* Structural blue-silver steel I-beam with rivets */}
          <g transform="rotate(-6 56 44)">
            {/* Top flange */}
            <polygon points="10,24 28,14 102,14 84,24" fill="#d0dce8" />
            {/* Web & bottom flange */}
            <rect x="10" y="24" width="74" height="8" fill="#9cb0c4" />
            <rect x="16" y="32" width="68" height="20" fill="#788da3" />
            <polygon points="10,52 16,46 84,46 84,52" fill="#b8cadb" />
            <rect x="10" y="52" width="74" height="9" fill="#9cb0c4" />
            {/* Right side 3D depth */}
            <polygon points="84,24 102,14 102,22 84,32" fill="#6d8299" />
            <polygon points="84,32 96,25 96,45 84,52" fill="#596d82" />
            <polygon points="84,52 102,42 102,51 84,61" fill="#6d8299" />
            {/* Metallic shine & rivets */}
            <path d="M26,18 L42,18 M54,18 L78,18" stroke="#f2f7fc" strokeWidth={2.5} />
            {[24, 42, 60, 76].map((rx) => (
              <circle key={rx} cx={rx} cy="42" r="2.6" fill="#d8e4f0" stroke="#46586b" strokeWidth={1.5} />
            ))}
          </g>
        </g>
      )

    case 'bucket':
      return (
        <g {...line}>
          {/* Shiny galvanized steel bucket with high arched wire bail handle */}
          <polygon points="24,30 88,30 77,74 35,74" fill="#b4c4d4" />
          <polygon points="30,30 45,30 42,74 35,74" fill="#dce7f2" stroke="none" />
          <polygon points="71,30 88,30 77,74 67,74" fill="#8ea0b3" stroke="none" />
          <polygon points="24,30 88,30 77,74 35,74" fill="none" />
          <path d="M28,46 Q56,52 84,46 M31,60 Q56,66 81,60" stroke="#7b8c9e" strokeWidth={2.2} fill="none" />
          <ellipse cx="56" cy="30" rx="32" ry="7.5" fill="#5d6e80" />
          <ellipse cx="56" cy="30" rx="27" ry="5" fill="#3a4654" stroke="none" />
          {/* Side handle ears + high arched bail handle */}
          <circle cx="24" cy="31" r="3.5" fill="#d8e3ed" />
          <circle cx="88" cy="31" r="3.5" fill="#d8e3ed" />
          <path d="M24,31 C24,2 88,2 88,31" stroke="#6c7d8f" strokeWidth={3} fill="none" />
          <rect x="46" y="6" width="20" height="7" rx="3.5" fill="#d98b3a" />
        </g>
      )

    case 'box':
      return (
        <g {...line} transform="translate(-6 -5) scale(1.12)">
          {/* Open corrugated cardboard box with 4 open flaps */}
          <polygon points="24,36 58,28 88,36 54,46" fill="#6e4b26" />
          {/* Left & right open flaps */}
          <polygon points="24,36 8,26 42,18 58,28" fill="#e0b87d" />
          <polygon points="58,28 74,18 104,26 88,36" fill="#d4a76a" />
          {/* Front & side walls */}
          <polygon points="24,36 54,46 54,74 24,64" fill="#c99758" />
          <polygon points="54,46 88,36 88,64 54,74" fill="#a8783d" />
          {/* Front open flaps */}
          <polygon points="24,36 54,46 44,58 12,48" fill="#e6c28b" />
          <polygon points="54,46 88,36 100,46 64,58" fill="#d9b074" />
        </g>
      )

    default:
      return null
  }
}
