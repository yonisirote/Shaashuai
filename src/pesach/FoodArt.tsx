/**
 * The little foods the candle uncovers. One 100x100 drawing each, in the same
 * hand-drawn register as the other games. Chametz and non-chametz share the
 * style on purpose: the difference is what the child has to know, not how the
 * art is drawn.
 */

import type { FoodId } from './layout'

const OUT = '#3b2517'

const line = {
  stroke: OUT,
  strokeWidth: 2.4,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
}

export function FoodArt({ id, size = 74 }: { id: FoodId; size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ overflow: 'visible' }} aria-hidden>
      <ellipse cx={50} cy={88} rx={32} ry={4.6} fill="rgba(0,0,0,.28)" />
      {render(id)}
    </svg>
  )
}

function render(id: FoodId) {
  switch (id) {
    case 'bread':
      return (
        <g {...line}>
          <path d="M18,82 Q9,68 14,50 Q20,28 50,26 Q80,28 86,50 Q91,68 82,82 Z" fill="#c98a4a" />
          <path d="M18,82 Q12,66 18,50 Q26,34 50,32 Q74,34 82,50 Q88,66 82,82 Z" fill="#dba05f" />
          <path d="M26,36 Q34,28 48,28" stroke="#f0c98d" strokeWidth={3.2} fill="none" />
          <path d="M32,45 L40,37 M46,43 L54,35 M60,43 L68,35" stroke="#8c5328" strokeWidth={3} fill="none" />
          <path d="M20,80 H80" stroke="#a96735" strokeWidth={2.4} />
        </g>
      )

    case 'challah':
      return (
        <g {...line}>
          <ellipse cx={50} cy={56} rx={36} ry={26} fill="#d99a4e" />
          <path d="M22,44 Q34,33 50,32 Q66,33 78,44" fill="none" stroke="#f0c07a" strokeWidth={4} />
          <path d="M20,54 Q34,44 50,43 Q66,44 80,54" fill="none" stroke="#b06f2e" strokeWidth={4.4} />
          <path d="M20,64 Q34,54 50,53 Q66,54 80,64" fill="none" stroke="#b06f2e" strokeWidth={4.4} />
          <path d="M24,72 Q38,64 50,63 Q62,64 76,72" fill="none" stroke="#b06f2e" strokeWidth={4.4} />
          <path d="M30,40 Q38,37 46,36" stroke="#f6d39a" strokeWidth={2.6} fill="none" />
          {[[36,50], [52,46], [66,51], [45,62], [59,62], [31,60]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={1.7} ry={1.2} fill="#f7e6bf" transform={`rotate(-18 ${x} ${y})`} />
          ))}
        </g>
      )

    case 'bagel':
      return (
        <g {...line}>
          <ellipse cx={50} cy={52} rx={33} ry={29} fill="#c98c4c" />
          <ellipse cx={50} cy={52} rx={24} ry={20} fill="#dba05f" />
          <ellipse cx={50} cy={54} rx={12} ry={9} fill="#4a2c18" />
          <ellipse cx={50} cy={52} rx={12} ry={9} fill="#2f1d11" />
          <path d="M28,36 Q38,28 52,27" stroke="#f0c98d" strokeWidth={3.2} fill="none" />
          {[[34, 34], [46, 29], [59, 30], [70, 38], [72, 54], [66, 68], [50, 76], [34, 70], [26, 56]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={1.8} ry={1.2} fill="#f7e6bf" transform={`rotate(${i * 24} ${x} ${y})`} />
          ))}
        </g>
      )

    case 'pita':
      return (
        <g {...line}>
          <ellipse cx={50} cy={54} rx={36} ry={30} fill="#dfb16a" />
          <ellipse cx={50} cy={56} rx={32} ry={26} fill="#e9c382" />
          <path d="M22,50 Q34,42 50,42 Q66,42 78,50" fill="none" stroke="#c58f4a" strokeWidth={3} />
          <path d="M28,58 Q38,52 50,52 Q62,52 72,58" fill="none" stroke="#c58f4a" strokeWidth={2.4} opacity=".7" />
          <path d="M18,62 Q32,72 50,70" fill="none" stroke="#f5daa6" strokeWidth={3} />
          {[[36, 46], [58, 44], [44, 64], [64, 62], [30, 68]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={1.4} fill="#b17a3c" opacity=".8" />
          ))}
        </g>
      )

    case 'pretzel':
      return (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g stroke={OUT} strokeWidth={15}>
            <path d="M50,54 C34,32 16,42 22,60 C28,78 46,76 56,60" />
            <path d="M50,54 C66,32 84,42 78,60 C72,78 54,76 44,60" />
            <path d="M50,54 C48,70 38,78 30,84" />
            <path d="M50,54 C52,70 62,78 70,84" />
          </g>
          <g stroke="#b06f2e" strokeWidth={10}>
            <path d="M50,54 C34,32 16,42 22,60 C28,78 46,76 56,60" />
            <path d="M50,54 C66,32 84,42 78,60 C72,78 54,76 44,60" />
            <path d="M50,54 C48,70 38,78 30,84" />
            <path d="M50,54 C52,70 62,78 70,84" />
          </g>
          <g stroke="#d99a4e" strokeWidth={4}>
            <path d="M50,54 C34,32 16,42 22,60 C28,78 46,76 56,60" />
            <path d="M50,54 C66,32 84,42 78,60 C72,78 54,76 44,60" />
          </g>
          {[[30, 48], [42, 38], [58, 38], [70, 48], [74, 62], [26, 62], [44, 72], [58, 70], [40, 56], [60, 56]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={1.6} fill="#f7e6bf" />
          ))}
        </g>
      )

    case 'cracker':
      return (
        <g {...line}>
          {/* A round, deep-golden savoury cracker: a clearly different shape
              from pale square matzah, even at the 60px gameplay size. */}
          <g transform="rotate(-9 50 54)">
            <circle cx={50} cy={53} r={35} fill="#b9772c" />
            {Array.from({ length: 16 }).map((_, i) => {
              const a = (i / 16) * Math.PI * 2
              return (
                <circle
                  key={i}
                  cx={50 + Math.cos(a) * 34}
                  cy={53 + Math.sin(a) * 34}
                  r={4.2}
                  fill="#c98a3e"
                />
              )
            })}
            <circle cx={50} cy={53} r={32} fill="#dda24d" />
            <circle cx={50} cy={53} r={27} fill="#e7b25f" opacity=".75" />
            <path d="M28,34 Q38,27 50,26" stroke="#f4cf8a" strokeWidth={3} fill="none" />
            {[
              [38, 42, 4.2],
              [58, 40, 3.7],
              [48, 56, 4.6],
              [66, 54, 3.4],
              [36, 62, 3.8],
              [56, 69, 3.2],
            ].map(([x, y, r], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r={r} fill="#8c5322" />
                <circle cx={x - 1} cy={y - 1.2} r={r * 0.45} fill="#5f3514" />
                <circle cx={x + 1.6} cy={y + 1.4} r={r * 0.6} fill="#b9772c" opacity=".55" />
              </g>
            ))}
            {[
              [32, 50],
              [64, 46],
              [46, 36],
              [70, 64],
              [40, 72],
              [54, 48],
              [28, 66],
            ].map(([x, y], i) => (
              <circle key={`s${i}`} cx={x} cy={y} r={1.1} fill="#fff4d6" opacity=".8" />
            ))}
          </g>
        </g>
      )

    case 'cookie':
      return (
        <g {...line}>
          <circle cx={50} cy={54} r={33} fill="#c98a4a" />
          <circle cx={50} cy={52} r={31} fill="#d99a58" />
          <path d="M28,34 Q38,26 50,25" stroke="#efc27f" strokeWidth={3} fill="none" />
          {[[36, 40], [52, 34], [66, 44], [30, 56], [48, 50], [64, 60], [40, 68], [56, 70], [72, 54], [44, 58]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={4.2} fill="#4a2c18" />
          ))}
          <path d="M28,68 Q34,74 42,74" stroke="#efc27f" strokeWidth={2.2} fill="none" opacity=".7" />
        </g>
      )

    case 'cake':
      return (
        <g {...line}>
          <path d="M22,54 L50,30 L78,54 L78,78 Q50,88 22,78 Z" fill="#f0cf9a" />
          <path d="M22,54 L50,30 L78,54 Q50,64 22,54 Z" fill="#f7e3bd" />
          <path d="M26,58 Q50,68 74,58 L74,68 Q50,78 26,68 Z" fill="#d98a8f" />
          <path d="M22,54 Q50,64 78,54" fill="none" stroke="#e4b6a8" strokeWidth={5} />
          <path d="M30,54 Q36,66 40,58 Q44,70 50,60 Q56,72 60,60 Q64,70 70,56" fill="none" stroke="#f4d6d8" strokeWidth={4} strokeLinecap="round" />
          <circle cx={50} cy={32} r={6.5} fill="#c9414e" />
          <path d="M50,26 Q52,20 57,18" fill="none" stroke="#4f8f49" strokeWidth={2.4} />
          <circle cx={50} cy={32} r={2.2} fill="#f08a92" />
        </g>
      )

    case 'donut':
      return (
        <g {...line}>
          <ellipse cx={50} cy={56} rx={34} ry={29} fill="#c98a4a" />
          <ellipse cx={50} cy={53} rx={34} ry={28} fill="#d99a58" />
          <ellipse cx={50} cy={51} rx={29} ry={23} fill="#ef9ab6" />
          <ellipse cx={50} cy={51} rx={11} ry={8.5} fill="#4a2c18" />
          <ellipse cx={50} cy={51} rx={9.5} ry={7} fill="#2f1d11" />
          <path d="M26,44 Q34,36 46,34" stroke="#ffc4d8" strokeWidth={3.2} fill="none" />
          {[[34, 38], [44, 34], [58, 34], [68, 40], [72, 52], [64, 60], [54, 64], [42, 62], [32, 54], [74, 46]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width={4.6} height={2.2} rx={1.1} fill={['#f4c93c', '#4fae4e', '#4a7de0', '#ffffff'][i % 4]} transform={`rotate(${i * 37} ${x} ${y})`} />
          ))}
        </g>
      )

    case 'pizza':
      return (
        <g {...line}>
          <path d="M50,86 L18,38 Q50,22 82,38 Z" fill="#e8b04c" />
          <path d="M50,80 L24,40 Q50,28 76,40 Z" fill="#f4c95e" />
          <path d="M18,38 Q50,22 82,38 Q50,48 18,38 Z" fill="#cf8b3c" />
          <path d="M22,40 Q50,30 78,40" fill="none" stroke="#b06f2e" strokeWidth={2} />
          {[[40, 50], [58, 52], [50, 64], [36, 62], [64, 66]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={6} fill="#c9414e" />
              <circle cx={x} cy={y} r={3.2} fill="#d95862" />
            </g>
          ))}
          <path d="M44,72 Q48,76 52,72" fill="none" stroke="#e0a13f" strokeWidth={2} />
        </g>
      )

    case 'matzah':
      return (
        <g {...line}>
          {/* Ordinary kosher-for-Pesach matzah: a pale, rough sheet with a
              broken corner and broad scorch marks. Never a round cracker. */}
          <g transform="rotate(-6 50 54)">
            <path
              d="M17,30 Q34,25 50,27 Q63,25 71,26 L82,37 L82,51 Q84,66 81,82 Q64,86 48,83 Q32,86 18,81 Q15,64 17,50 Q14,40 17,30 Z"
              fill="#f4e4ba"
            />
            <path d="M17,30 Q34,25 50,27 Q63,25 71,26 L74,33 Q62,32 49,34 Q33,32 18,36 Z" fill="#fbf0d0" />
            <path d="M82,37 L71,40 L75,52" fill="#e2c98f" opacity=".85" />
            <path d="M17,58 Q34,54 50,56 Q67,54 83,58" fill="none" stroke="#c9ac70" strokeWidth={2.4} opacity=".8" />
            <path d="M20,70 Q38,67 52,69 Q68,67 80,70" fill="none" stroke="#c9ac70" strokeWidth={2} opacity=".55" />
            <path d="M29,31 Q27,50 29,80 M49,29 Q51,54 48,83 M69,31 Q71,55 68,80" stroke="#d3b982" strokeWidth={1.5} opacity=".6" />
            {/* broad scorched blisters, clearly not crisp round holes */}
            <path d="M31,38 Q26,42 28,49 Q34,53 40,49 Q43,43 38,38 Q35,35 31,38 Z" fill="#a5682e" opacity=".78" />
            <path d="M47,37 Q42,42 45,48 Q51,52 57,47 Q59,41 54,37 Q50,34 47,37 Z" fill="#8f5423" opacity=".7" />
            <path d="M35,61 Q30,66 33,73 Q40,78 47,72 Q50,65 44,61 Q40,58 35,61 Z" fill="#9a5c27" opacity=".72" />
            <path d="M61,55 Q57,60 60,66 Q66,70 72,65 Q74,58 68,54 Q64,51 61,55 Z" fill="#b6763a" opacity=".6" />
            <path d="M55,62 Q63,66 71,62 M26,44 Q34,48 40,44" fill="none" stroke="#7c451c" strokeWidth={2.2} opacity=".55" />
            <path d="M24,62 Q26,66 25,71 M62,34 Q64,38 62,42" stroke="#7c451c" strokeWidth={1.6} opacity=".5" />
            <circle cx={41} cy={44} r={1.2} fill="#5f3514" opacity=".6" />
            <circle cx={58} cy={62} r={1.1} fill="#5f3514" opacity=".55" />
            <path d="M70,27 L82,37" stroke="#8a6a3a" strokeWidth={1.8} strokeDasharray="2 3" opacity=".6" />
          </g>
        </g>
      )

    case 'apple':
      return (
        <g {...line}>
          <path d="M50,30 Q32,20 24,38 Q18,54 26,70 Q34,86 46,78 Q50,76 54,78 Q66,86 74,70 Q82,54 76,38 Q68,20 50,30 Z" fill="#c9414e" />
          <path d="M50,30 Q36,24 28,42 Q24,56 30,68 Q36,80 46,74 Q50,72 50,66 Z" fill="#df5a66" />
          <path d="M42,40 Q36,48 36,58" stroke="#f08a92" strokeWidth={3} fill="none" />
          <path d="M50,30 Q49,22 52,16" fill="none" stroke="#6b4a2a" strokeWidth={3} />
          <path d="M52,20 Q62,12 70,18 Q64,28 52,24 Z" fill="#4f8f49" />
          <path d="M54,22 Q60,18 66,19" stroke="#7ab86b" strokeWidth={2} fill="none" />
        </g>
      )

    case 'banana':
      return (
        <g {...line} transform="translate(0 6)">
          <path d="M24,26 Q20,52 34,70 Q48,86 72,82 Q56,74 50,58 Q44,38 42,24 Q34,22 24,26 Z" fill="#f4d34a" />
          <path d="M28,30 Q24,52 38,68 Q46,76 58,78 Q48,68 44,54 Q38,38 38,28 Z" fill="#ffe884" />
          <path d="M24,26 Q33,24 42,24" fill="none" stroke="#8c6a2a" strokeWidth={3.4} />
          <path d="M72,82 Q65,80 58,78" fill="none" stroke="#8c6a2a" strokeWidth={3.4} />
          <path d="M32,40 Q30,54 38,66" stroke="#d9b93a" strokeWidth={2.2} fill="none" />
        </g>
      )

    case 'egg':
      return (
        <g {...line}>
          <path d="M50,22 Q68,22 74,44 Q80,68 66,80 Q56,88 44,82 Q28,74 28,54 Q28,32 50,22 Z" fill="#f2e8d4" />
          <path d="M50,26 Q64,26 69,46 Q73,64 63,75 Q55,82 46,77 Q34,70 34,54 Q34,36 50,26 Z" fill="#fbf5e7" />
          <path d="M40,38 Q36,46 37,54" stroke="#ffffff" strokeWidth={3} fill="none" />
          <path d="M44,70 Q52,74 60,69" fill="none" stroke="#dccfba" strokeWidth={2} />
        </g>
      )

    case 'potato':
      return (
        <g {...line}>
          <ellipse cx={50} cy={54} rx={34} ry={27} fill="#a9773e" transform="rotate(-12 50 54)" />
          <ellipse cx={50} cy={52} rx={31} ry={24} fill="#bd8a4d" transform="rotate(-12 50 54)" />
          <path d="M34,40 Q44,34 56,36" stroke="#d9ab6e" strokeWidth={3} fill="none" />
          {[[36, 48], [52, 40], [64, 54], [44, 62], [58, 66], [30, 58]].map(([x, y], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y} rx={3.2} ry={2.2} fill="#8c5c2c" transform={`rotate(${i * 29} ${x} ${y})`} />
              <circle cx={x} cy={y} r={0.8} fill="#5f3b18" />
            </g>
          ))}
        </g>
      )

    case 'carrot':
      return (
        <g {...line}>
          <path d="M50,86 Q30,68 28,44 Q28,34 40,32 L64,32 Q72,34 70,44 Q66,68 50,86 Z" fill="#e88434" transform="rotate(8 50 56)" />
          <path d="M44,40 Q40,58 48,76" stroke="#f4a85a" strokeWidth={3} fill="none" />
          <path d="M34,34 Q28,18 22,14 Q30,30 26,34 Q36,34 40,36" fill="#4f8f49" />
          <path d="M42,30 Q40,12 36,6 Q40,22 34,30 Q44,26 48,30" fill="#3f8a37" />
          <path d="M50,30 Q52,12 58,8 Q54,24 60,30 Q52,28 50,34" fill="#61a758" />
          {[46, 56, 66].map((y, i) => (
            <path key={i} d={`M${38 + i * 2},${y} Q50,${y + 5} ${62 - i * 2},${y}`} fill="none" stroke="#c96a28" strokeWidth={1.8} />
          ))}
        </g>
      )

    case 'cheese':
      return (
        <g {...line}>
          <path d="M18,74 L34,34 Q50,42 82,36 L82,74 Z" fill="#e8b23f" />
          <path d="M18,74 L34,34 Q50,42 82,36" fill="none" stroke="#f4cf6a" strokeWidth={3} />
          <path d="M18,74 L82,74 L82,66 L18,58 Z" fill="#c9912c" />
          {[[40, 52, 6], [58, 46, 4.4], [68, 60, 5], [48, 64, 3.6], [30, 46, 3.2], [70, 40, 2.8]].map(([x, y, r], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={r} fill="#b07a22" />
              <circle cx={x + 1.4} cy={y + 1.2} r={r * 0.55} fill="#9a671a" />
            </g>
          ))}
        </g>
      )

    case 'grapes':
      return (
        <g {...line}>
          <path d="M50,30 Q48,20 54,14" fill="none" stroke="#6b4a2a" strokeWidth={3} />
          <path d="M52,22 Q64,12 72,20 Q64,30 54,28 Z" fill="#4f8f49" />
          <path d="M50,24 Q42,18 38,24 Q44,30 50,30 Z" fill="#61a758" />
          {[
            [50, 34], [38, 40], [62, 40], [30, 50], [50, 50], [70, 50], [38, 60], [62, 60], [50, 70], [28, 64], [72, 64], [50, 82],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={9.5} fill="#7a4c9e" />
              <circle cx={x - 2.4} cy={y - 2.8} r={3.2} fill="#a47ac4" />
            </g>
          ))}
        </g>
      )

    case 'orange':
      return (
        <g {...line}>
          <circle cx={50} cy={54} r={32} fill="#e8872e" />
          <circle cx={48} cy={52} r={30} fill="#f49a3a" />
          <path d="M34,36 Q26,46 28,58" stroke="#ffbe70" strokeWidth={4} fill="none" />
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx={50 + Math.cos(i * 2.1) * (12 + (i % 3) * 6)} cy={54 + Math.sin(i * 1.7) * (10 + (i % 4) * 4)} r={1.1} fill="#d97722" />
          ))}
          <path d="M50,22 Q49,15 53,10" fill="none" stroke="#6b4a2a" strokeWidth={2.8} />
          <path d="M53,14 Q63,8 70,14 Q62,23 53,19 Z" fill="#4f8f49" />
        </g>
      )

    case 'cucumber':
      return (
        <g {...line} transform="rotate(-16 50 54)">
          <rect x={20} y={38} width={60} height={32} rx={16} fill="#3f8a37" />
          <rect x={24} y={41} width={52} height={26} rx={13} fill="#61a758" />
          <path d="M24,50 Q50,44 76,50" stroke="#8ccb76" strokeWidth={3} fill="none" />
          <path d="M24,58 Q50,52 76,58" stroke="#4f8f49" strokeWidth={2.2} fill="none" />
          {[32, 44, 56, 68].map((x, i) => (
            <circle key={i} cx={x} cy={i % 2 ? 46 : 62} r={1.2} fill="#2e6e2a" />
          ))}
          <path d="M80,50 Q84,46 86,40" fill="none" stroke="#3f8a37" strokeWidth={2.4} />
        </g>
      )
  }
}
