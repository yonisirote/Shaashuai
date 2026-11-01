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
          <path d="M14,70 Q56,50 100,20" stroke="#6b4a2a" strokeWidth={4} fill="none" />
          <path d="M20,68 Q16,46 30,34 Q36,50 32,66 Z" fill="#5aa64a" />
          <path d="M34,62 Q32,38 50,26 Q52,46 44,62 Z" fill="#3f8a37" />
          <path d="M50,55 Q50,30 70,20 Q68,42 58,55 Z" fill="#5aa64a" />
          <path d="M64,48 Q68,26 90,16 Q84,38 72,50 Z" fill="#3f8a37" />
          <path d="M30,64 Q38,76 56,80 Q46,66 40,60 Z" fill="#3f8a37" />
          <path d="M48,58 Q58,72 78,74 Q64,60 56,53 Z" fill="#5aa64a" />
          <path d="M66,50 Q78,62 98,60 Q82,50 74,44 Z" fill="#3f8a37" />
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
          <polygon points="12,54 60,14 104,32 56,72" fill="#dcc894" />
          <g stroke="#b99c60" strokeWidth={1.8}>
            {Array.from({ length: 9 }, (_, i) => (
              <line key={i} x1={12 + i * 6.2} y1={54 - i * 4.6} x2={56 + i * 6.2} y2={72 - i * 4.6} />
            ))}
          </g>
          <polygon points="12,54 60,14 104,32 56,72" fill="none" />
          <path d="M12,54 L56,72" stroke="#a98a4f" strokeWidth={5} />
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
          <path d="M12,30 Q56,16 100,28 L98,62 Q56,74 14,64 Z" fill="#efe0bd" />
          <path d="M13,44 Q56,34 99,44" stroke="#d6c39a" strokeWidth={2.2} fill="none" />
          <path d="M30,21 L33,66" stroke="#a9793f" strokeWidth={4.5} />
          <path d="M74,22 L77,66" stroke="#a9793f" strokeWidth={4.5} />
        </g>
      )

    case 'loose-sheet':
      return (
        <g {...line}>
          <path d="M10,58 Q18,30 40,26 Q66,20 84,28 Q104,36 98,60 Q84,74 54,72 Q24,74 10,58 Z" fill="#fbfbfd" />
          <path d="M26,36 Q40,52 34,66" stroke="#dcdce6" strokeWidth={2.5} fill="none" />
          <path d="M56,30 Q64,50 58,68" stroke="#dcdce6" strokeWidth={2.5} fill="none" />
          <path d="M84,34 Q88,50 82,64" stroke="#dcdce6" strokeWidth={2.5} fill="none" />
          <path d="M98,24 q7,-7 13,0" stroke="#c9cdd8" strokeWidth={2} fill="none" />
          <path d="M100,34 q6,-5 11,0" stroke="#c9cdd8" strokeWidth={2} fill="none" />
        </g>
      )

    case 'hole':
      return (
        <g {...line}>
          <rect x="10" y="18" width="92" height="52" rx="3" fill="#c98a4b" />
          <path d="M12,28 H100 M12,58 H100" stroke="#b07a3e" strokeWidth={2} />
          <path d="M42,26 L62,22 L68,38 L60,52 L44,50 L36,38 Z" fill="#241a12" stroke="#7a5327" />
        </g>
      )

    case 'tarp':
      return (
        <g {...line}>
          <path d="M10,56 Q14,26 40,22 L70,18 Q96,22 102,46 Q98,66 70,72 L40,74 Q16,72 10,56 Z" fill="#4f94db" />
          <path d="M24,28 Q46,44 40,70" stroke="#3b76b5" strokeWidth={2.5} fill="none" />
          <path d="M68,22 Q60,46 78,70" stroke="#3b76b5" strokeWidth={2.5} fill="none" />
          <circle cx="17" cy="40" r="3" fill="#dbe8f6" />
          <circle cx="97" cy="34" r="3" fill="#dbe8f6" />
          <circle cx="99" cy="56" r="3" fill="#dbe8f6" />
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
          <g transform="rotate(-4 56 42)">
            <rect x="6" y="24" width="100" height="42" rx="3" fill="#c08a4f" />
            <path d="M16,36 Q52,28 96,38" stroke="#a36f3a" strokeWidth={2} fill="none" />
            <path d="M16,50 Q52,42 96,52" stroke="#a36f3a" strokeWidth={2} fill="none" />
            <circle cx="22" cy="32" r="2.2" fill="#7a5327" stroke="none" />
            <circle cx="90" cy="32" r="2.2" fill="#7a5327" stroke="none" />
          </g>
        </g>
      )

    default:
      return null
  }
}
