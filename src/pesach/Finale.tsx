/**
 * Morning, after the search: the ten pieces are burned. Nothing is counted,
 * nothing is scored — the reward is the fire going up in daylight and the
 * feather and candle resting on the stone afterwards.
 */

import { STAGE, type FoodId } from './layout'
import { FoodArt } from './FoodArt'

const PILE = [
  { dx: -88, dy: 18, s: 0.62, rot: -12 },
  { dx: -32, dy: 0, s: 0.7, rot: 6 },
  { dx: 30, dy: 14, s: 0.64, rot: -6 },
  { dx: 84, dy: 2, s: 0.58, rot: 14 },
  { dx: -56, dy: 58, s: 0.56, rot: 4 },
  { dx: 6, dy: 48, s: 0.68, rot: -8 },
  { dx: 64, dy: 56, s: 0.56, rot: 10 },
  { dx: -110, dy: -22, s: 0.48, rot: 8 },
  { dx: 116, dy: 44, s: 0.46, rot: -14 },
  { dx: 0, dy: -42, s: 0.48, rot: -4 },
]

const CX = 600
const CY = 552

export function FinaleScene({ foods }: { foods: FoodId[] }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-label="The chametz is burned">
      <svg viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} width={STAGE.w} height={STAGE.h} className="absolute inset-0">
        <defs>
          <linearGradient id="ps-dawn-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6f9ccb" />
            <stop offset="42%" stopColor="#e7b98f" />
            <stop offset="72%" stopColor="#ffd49a" />
            <stop offset="100%" stopColor="#ffe8b8" />
          </linearGradient>
          <radialGradient id="ps-dawn-sun">
            <stop offset="0%" stopColor="#fff6cf" stopOpacity=".95" />
            <stop offset="34%" stopColor="#ffd98b" stopOpacity=".55" />
            <stop offset="100%" stopColor="#ffbf63" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ps-dawn-grass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6f9a51" />
            <stop offset="100%" stopColor="#3f6a38" />
          </linearGradient>
          <linearGradient id="ps-dawn-pat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b8a48b" />
            <stop offset="100%" stopColor="#8f7c65" />
          </linearGradient>
          <radialGradient id="ps-fire-glow">
            <stop offset="0%" stopColor="#ffb95e" stopOpacity=".75" />
            <stop offset="42%" stopColor="#ff8a3c" stopOpacity=".3" />
            <stop offset="100%" stopColor="#ff8a3c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ps-ash">
            <stop offset="0%" stopColor="#ffcf7a" stopOpacity=".8" />
            <stop offset="100%" stopColor="#ff8a3c" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* sky and sun */}
        <rect width={STAGE.w} height={STAGE.h} fill="url(#ps-dawn-sky)" />
        <circle cx={946} cy={210} r={250} fill="url(#ps-dawn-sun)" />
        <circle cx={946} cy={210} r={48} fill="#fff3c9" />
        <circle cx={946} cy={210} r={38} fill="#ffe9a8" opacity=".9" />
        {[
          [140, 96, 34, 11],
          [260, 140, 26, 8],
          [770, 118, 30, 9],
          [1080, 86, 38, 12],
          [880, 160, 22, 7],
        ].map(([x, y, rx, ry], i) => (
          <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#fff4d8" opacity={0.55 - i * 0.04} />
        ))}
        {[
          [1020, 160, 1],
          [1042, 176, -1],
          [1010, 190, 0],
        ].map(([x, y, dir], i) => (
          <path key={i} d={`M${x},${y} q8,-6 16,0 q-8,4 -16,0 q${dir * 7},-7 ${dir * 14},-1`} fill="none" stroke="#5c5a58" strokeWidth={2} opacity=".5" />
        ))}

        {/* far hills and the house */}
        <path d="M0,474 Q180,430 380,464 Q600,500 820,456 Q1020,416 1200,462 L1200,600 L0,600 Z" fill="#7a9a70" opacity=".9" />
        <path d="M0,510 Q240,480 460,506 Q700,534 940,500 Q1080,480 1200,498 L1200,640 L0,640 Z" fill="#608a58" />
        <g>
          <path d="M176,424 L260,368 L348,424 L348,516 L176,516 Z" fill="#f2e7d0" stroke="#8a6a4c" strokeWidth={3} />
          <path d="M160,428 L262,360 L364,428 Z" fill="#b45445" stroke="#7a2f28" strokeWidth={3} />
          <rect x={214} y={446} width={34} height={28} fill="#7b9bb8" stroke="#4a6078" strokeWidth={2} />
          <rect x={282} y={446} width={34} height={28} fill="#7b9bb8" stroke="#4a6078" strokeWidth={2} />
          <rect x={250} y={474} width={30} height={42} fill="#6b4a2a" />
          <path d="M300,382 Q310,344 326,330 M318,330 Q326,344 322,360" fill="none" stroke="#e9e0cf" strokeWidth={8} strokeLinecap="round" opacity=".7" />
        </g>

        {/* tree */}
        <g>
          <rect x={1048} y={430} width={22} height={130} fill="#5b3f27" />
          <circle cx={1059} cy={394} r={72} fill="#4f7f48" />
          <circle cx={1004} cy={424} r={50} fill="#5a8c50" />
          <circle cx={1112} cy={424} r={54} fill="#477a43" />
          <circle cx={1050} cy={352} r={46} fill="#659b5b" />
          <circle cx={1084} cy={372} r={40} fill="#5d9454" />
        </g>

        {/* grass and patio */}
        <path d="M0,560 Q300,536 600,552 Q900,568 1200,540 L1200,760 L0,760 Z" fill="url(#ps-dawn-grass)" />
        <path d="M0,612 Q300,592 600,606 Q900,620 1200,596 L1200,760 L0,760 Z" fill="#527a45" />
        <ellipse cx={CX} cy={646} rx={286} ry={82} fill="url(#ps-dawn-pat)" />
        <ellipse cx={CX} cy={646} rx={286} ry={82} fill="none" stroke="#7a6854" strokeWidth={3} opacity=".55" />
        {[
          [430, 620], [500, 658], [690, 622], [750, 660], [610, 700], [830, 606], [360, 660],
        ].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={26 + (i % 3) * 6} ry={10 + (i % 2) * 3} fill="#9b8972" opacity=".65" stroke="#786757" strokeWidth={1.5} />
        ))}

        {/* stone fire ring */}
        <ellipse cx={CX} cy={628} rx={144} ry={38} fill="#3d342d" />
        <ellipse cx={CX} cy={624} rx={132} ry={32} fill="#5a4d40" />
        <ellipse cx={CX} cy={624} rx={116} ry={26} fill="#2a241f" />
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * Math.PI * 2
          return <ellipse key={i} cx={CX + Math.cos(a) * 132} cy={624 + Math.sin(a) * 32} rx={17} ry={9} fill={i % 2 ? '#a3917b' : '#8f7c65'} stroke="#6b5c4b" strokeWidth={1.6} />
        })}

        {/* logs */}
        <g>
          <path d="M522,600 Q600,572 686,600 Q600,628 522,600 Z" fill="#4a3424" stroke="#2c1d12" strokeWidth={3} />
          <path d="M534,592 Q600,574 670,590" fill="none" stroke="#6b4a2e" strokeWidth={5} opacity=".8" />
          <path d="M540,614 Q600,596 664,612" fill="none" stroke="#3a2819" strokeWidth={4} />
          <path d="M556,582 L646,606 M646,582 L556,606" stroke="#3a2819" strokeWidth={2.6} opacity=".8" />
        </g>

        {/* soft glow under the fire */}
        <ellipse cx={CX} cy={606} rx={230} ry={110} fill="url(#ps-fire-glow)" opacity=".65" />

        {/* still life: the candle stub and feather left on a stone */}
        <g>
          <ellipse cx={272} cy={646} rx={94} ry={20} fill="#7a6854" />
          <ellipse cx={272} cy={642} rx={88} ry={17} fill="#a3917b" stroke="#6b5c4b" strokeWidth={2} />
          <rect x={236} y={616} width={16} height={24} rx={3} fill="#e9d8b6" stroke="#a98c60" strokeWidth={1.6} />
          <path d="M244,616 Q242,608 246,604" fill="none" stroke="#3a2a1d" strokeWidth={2} />
          <path d="M258,642 Q280,616 316,590 Q302,626 272,644 Z" fill="#f4ead2" stroke="#8a7558" strokeWidth={1.8} />
          <path d="M258,642 Q286,620 316,590" fill="none" stroke="#7a6448" strokeWidth={2} />
        </g>

        {/* back flames (in front of the food layer too, in the second svg) */}
        <g className="ps-fire-grow" style={{ transformOrigin: `${CX}px 624px` }}>
          <Flame x={CX - 42} y={616} s={1.2} delay={0} />
          <Flame x={CX + 34} y={618} s={1.5} delay={-0.35} />
          <Flame x={CX - 4} y={618} s={1.9} delay={-0.7} />
          <Flame x={CX + 72} y={620} s={0.9} delay={-0.2} />
          <Flame x={CX - 78} y={620} s={0.85} delay={-0.55} />
        </g>

        {/* embers */}
        <ellipse cx={CX} cy={624} rx={96} ry={20} fill="url(#ps-ash)" opacity=".55" />
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * Math.PI * 2 + 0.3
          return <circle key={i} cx={CX + Math.cos(a) * (40 + (i % 4) * 18)} cy={626 + Math.sin(a) * (8 + (i % 3) * 5)} r={2 + (i % 2)} fill="#ffcf7a" opacity={0.45 + (i % 3) * 0.18} />
        })}

        {/* grass tufts */}
        {[
          [96, 700], [180, 736], [340, 706], [860, 716], [980, 684], [1110, 720], [760, 748],
        ].map(([x, y], i) => (
          <g key={i} stroke="#3f6a38" strokeWidth={2.4} fill="none" strokeLinecap="round">
            <path d={`M${x},${y} q-3,-16 -10,-22`} />
            <path d={`M${x},${y} q2,-18 8,-26`} />
            <path d={`M${x},${y} q8,-12 18,-16`} />
          </g>
        ))}
      </svg>

      {/* the ten pieces, on the fire */}
      <div className="pointer-events-none absolute inset-0">
        {foods.map((food, i) => {
          const p = PILE[i % PILE.length]
          const size = Math.round(74 * p.s)
          return (
            <div
              key={`${food}-${i}`}
              className="ps-finale-food absolute"
              style={{
                left: CX + p.dx - size / 2,
                top: CY + p.dy - size,
                width: size,
                height: size,
                animationDelay: `${1.9 + i * 0.07}s`,
              }}
            >
              <div style={{ width: '100%', height: '100%', transform: `rotate(${p.rot}deg)`, filter: 'drop-shadow(0 4px 4px rgba(0,0,0,.35))' }}>
                <FoodArt id={food} size={size} />
              </div>
            </div>
          )
        })}
      </div>

      {/* the fire in front of the food */}
      <svg viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} width={STAGE.w} height={STAGE.h} className="pointer-events-none absolute inset-0">
        <g className="ps-fire-grow" style={{ transformOrigin: `${CX}px 624px` }}>
          <Flame x={CX - 20} y={638} s={1.4} delay={-0.15} />
          <Flame x={CX + 20} y={640} s={1.1} delay={-0.5} />
          <Flame x={CX + 54} y={640} s={0.7} delay={-0.8} />
          <Flame x={CX - 58} y={640} s={0.75} delay={-0.3} />
        </g>
        <g className="ps-fire-grow" style={{ transformOrigin: `${CX}px 624px` }}>
          <Flame x={CX - 4} y={636} s={1.05} delay={-0.9} />
        </g>
        {Array.from({ length: 9 }).map((_, i) => (
          <circle
            key={i}
            className="ps-spark"
            cx={CX + (i - 4) * 19}
            cy={586 - (i % 4) * 12}
            r={2 + (i % 3)}
            fill="#ffd27a"
            style={{ animationDelay: `${i * 0.23}s` }}
          />
        ))}
        <g className="ps-smoke">
          <path d={`M${CX + 18},${548} q-18,-52 8,-96 q22,-40 2,-78`} fill="none" stroke="#efe3cf" strokeWidth={12} strokeLinecap="round" opacity=".25" />
          <path d={`M${CX - 34},${554} q16,-46 -8,-84 q-20,-34 -2,-66`} fill="none" stroke="#efe3cf" strokeWidth={9} strokeLinecap="round" opacity=".18" />
        </g>
      </svg>

      <div className="ps-finale-glow pointer-events-none absolute" style={{ left: CX - 250, top: 330, width: 500, height: 380 }} />
      <p className="sr-only">The ten pieces of chametz are burned. The search is complete.</p>
    </div>
  )
}

function Flame({ x, y, s, delay }: { x: number; y: number; s: number; delay: number }) {
  return (
    <g className="ps-flame" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${delay}s` }}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M0,0 C-24,-26 -18,-64 0,-96 C18,-64 24,-26 0,0 Z" fill="#ff8a2e" opacity=".85" />
        <path d="M0,-4 C-15,-26 -12,-54 0,-76 C12,-54 15,-26 0,-4 Z" fill="#ffc04d" />
        <path d="M0,-8 C-8,-22 -6,-42 0,-56 C6,-42 8,-22 0,-8 Z" fill="#fff0b8" />
      </g>
    </g>
  )
}
