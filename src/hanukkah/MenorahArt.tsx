/**
 * The hanukkiah, drawn once and used at two scales: big in the close-up
 * (where candles are set and lit) and small in the room scene (on the
 * sideboard, at the chosen spot, and glowing in the finale).
 *
 * All coordinates are the close-up stage coordinates from layout.ts; `cx`,
 * `baseY` and `s` place the plinth's bottom-centre at any size.
 *
 * Classic rounded-branch shape: eight arms spring from the stem in deepening
 * bows to level cups, with the shamash raised on the centre shaft.
 */

import { CUP_X, SHAMASH_X } from './layout'

const OUT = '#6b4a17'

export interface MenorahCandles {
  /** 8 colours, left to right. null = cup empty. */
  branch: (string | null)[]
  shamash: string | null
  litBranch: boolean[]
  shamashLit: boolean
}

interface Props extends MenorahCandles {
  cx: number
  baseY: number
  s: number
  /** Candles melt away at the end of a night. */
  burning?: boolean
}

export function MenorahArt({ cx, baseY, s, branch, shamash, litBranch, shamashLit, burning = false }: Props) {
  return (
    <g transform={`translate(${cx - SHAMASH_X * s}, ${baseY - 744 * s}) scale(${s})`}>
      <defs>
        <linearGradient id="hk-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2c14e" />
          <stop offset="55%" stopColor="#d9a441" />
          <stop offset="100%" stopColor="#b07c2c" />
        </linearGradient>
        <radialGradient id="hk-flameGlow">
          <stop offset="0%" stopColor="#ffd97a" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#ffc84d" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffc84d" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* plinth */}
      <rect x={560} y={708} width={80} height={22} rx={7} fill="url(#hk-gold)" stroke={OUT} strokeWidth={2.5} />
      <rect x={548} y={730} width={104} height={14} rx={7} fill="url(#hk-gold)" stroke={OUT} strokeWidth={2.5} />

      {/* eight arms, outermost drawn first so the inner ones sit on top */}
      {[7, 6, 5, 4, 3, 2, 1, 0].map((i) => {
        const x = CUP_X[i]
        const mid = (SHAMASH_X + x) / 2
        const depth = 640 + Math.abs(x - SHAMASH_X) * 0.35
        const d = `M${SHAMASH_X},698 Q${mid},${depth} ${x},590`
        return (
          <g key={i}>
            <path d={d} stroke={OUT} strokeWidth={13} fill="none" strokeLinecap="round" />
            <path d={d} stroke="#d9a441" strokeWidth={8.5} fill="none" strokeLinecap="round" />
            <path d={d} stroke="#f6d778" strokeWidth={3.2} fill="none" strokeLinecap="round" opacity=".8" />
          </g>
        )
      })}

      {/* centre shaft, knop and the shamash's raised holder */}
      <rect x={593} y={562} width={14} height={146} rx={6} fill="url(#hk-gold)" stroke={OUT} strokeWidth={2.4} />
      <circle cx={SHAMASH_X} cy={556} r={10} fill="url(#hk-gold)" stroke={OUT} strokeWidth={2.4} />
      <rect x={596} y={478} width={8} height={82} rx={4} fill="url(#hk-gold)" stroke={OUT} strokeWidth={2.2} />

      {/* cups. Nothing marks which ones take candles — that is the game. */}
      {CUP_X.map((x, i) => (
        <g key={i}>
          <rect x={x - 13} y={573} width={26} height={17} rx={5} fill="url(#hk-gold)" stroke={OUT} strokeWidth={2.4} />
          <rect x={x - 9} y={575} width={18} height={3.5} rx={1.75} fill="#f6d778" opacity=".9" />
        </g>
      ))}
      <g>
        <rect x={SHAMASH_X - 15} y={460} width={30} height={18} rx={5} fill="url(#hk-gold)" stroke={OUT} strokeWidth={2.4} />
        <rect x={SHAMASH_X - 11} y={462} width={22} height={3.5} rx={1.75} fill="#f6d778" opacity=".9" />
      </g>

      {/* candles on their cups. On the melt the flame sinks exactly as far
          as its candle shrinks, so it stays on the descending wick. */}
      {CUP_X.map((x, i) => {
        const color = branch[i]
        if (!color) return null
        return (
          <g key={i}>
            <Candle x={x} baseY={573} h={88} color={color} burning={burning} />
            {litBranch[i] && <Flame x={x} y={476} delay={i * 0.13} burning={burning} sink={83} />}
          </g>
        )
      })}
      {shamash && (
        <g>
          <Candle x={SHAMASH_X} baseY={460} h={112} color={shamash} burning={burning} />
          {shamashLit && <Flame x={SHAMASH_X} y={339} delay={0.05} burning={burning} sink={105} />}
        </g>
      )}
    </g>
  )
}

/** A rounded, slightly shaded candle with its wick. */
export function Candle({ x, baseY, h, color, burning }: { x: number; baseY: number; h: number; color: string; burning: boolean }) {
  return (
    <g className={burning ? 'hk-burn' : undefined}>
      <rect x={x - 9} y={baseY - h} width={18} height={h} rx={7} fill={color} stroke="rgba(0,0,0,.2)" strokeWidth={1.2} />
      <rect x={x - 5.5} y={baseY - h + 5} width={5} height={h - 12} rx={2.5} fill="rgba(255,255,255,.4)" />
      <rect x={x - 9} y={baseY - 16} width={18} height={16} rx={7} fill="rgba(0,0,0,.14)" />
      <line x1={x} y1={baseY - h} x2={x} y2={baseY - h - 9} stroke="#3a2a1d" strokeWidth={2.6} strokeLinecap="round" />
    </g>
  )
}

/** The flame: a glow, a teardrop and a bright core, all gently flickering.
 *  While its candle melts away the flame sinks with it (`sink` = how far the
 *  candle shrinks) and keeps flickering until the wax is gone. */
export function Flame({ x, y, delay, burning, sink = 83 }: { x: number; y: number; delay: number; burning?: boolean; sink?: number }) {
  const art = (
    <>
      <circle cx={x} cy={y - 4} r={34} fill="url(#hk-flameGlow)" />
      <path
        d={`M${x},${y - 27} C${x + 9},${y - 15} ${x + 7},${y - 2} ${x},${y + 12} C${x - 7},${y - 2} ${x - 9},${y - 15} ${x},${y - 27} Z`}
        fill="#ffb02e"
      />
      <path
        d={`M${x},${y - 18} C${x + 5},${y - 9} ${x + 4},${y - 1} ${x},${y + 7} C${x - 4},${y - 1} ${x - 5},${y - 9} ${x},${y - 18} Z`}
        fill="#ffe9a3"
      />
    </>
  )
  if (burning) {
    return (
      <g className="hk-burnflame" style={{ ['--sink' as string]: `${sink}px` }}>
        <g className="hk-flame" style={{ animationDelay: `${delay}s` }}>
          {art}
        </g>
      </g>
    )
  }
  return (
    <g className="hk-flame" style={{ animationDelay: `${delay}s` }}>
      {art}
    </g>
  )
}
