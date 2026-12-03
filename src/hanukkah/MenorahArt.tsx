/**
 * The hanukkiah, drawn once and used at two scales: big in the close-up
 * (where candles are set and lit) and small in the room scene (on the
 * sideboard, at the chosen spot, and glowing in the finale).
 *
 * All coordinates are the close-up stage coordinates from layout.ts; `cx`,
 * `baseY` and `s` place the plinth's bottom-centre at any size.
 *
 * The shape is one continuous traditional hanukkiah: a tapered central
 * shaft rising from a restrained tiered foot, eight branches sweeping out
 * from the stem in a single family of curves, each ending in a flared cup.
 * The shamash rides higher on the centre shaft.
 *
 * Material: warm brass with a dark rim, a soft body gradient and a narrow
 * specular line down every rounded arm.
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
          <stop offset="0%" stopColor="#ffe08a" />
          <stop offset="18%" stopColor="#f4c95a" />
          <stop offset="55%" stopColor="#d9a441" />
          <stop offset="82%" stopColor="#bf8730" />
          <stop offset="100%" stopColor="#9a6520" />
        </linearGradient>
        <linearGradient id="hk-goldStem" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9a6520" />
          <stop offset="26%" stopColor="#e0b04c" />
          <stop offset="56%" stopColor="#ffe79a" />
          <stop offset="100%" stopColor="#b5842c" />
        </linearGradient>
        <linearGradient id="hk-brassArm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7d476" />
          <stop offset="42%" stopColor="#ddaa45" />
          <stop offset="100%" stopColor="#a9701f" />
        </linearGradient>
        <radialGradient id="hk-flameGlow">
          <stop offset="0%" stopColor="#ffe6a0" stopOpacity="0.95" />
          <stop offset="38%" stopColor="#ffd05c" stopOpacity="0.5" />
          <stop offset="70%" stopColor="#ffb62e" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ffc84d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hk-flameBody" cx="50%" cy="68%" r="62%">
          <stop offset="0%" stopColor="#fff8d0" />
          <stop offset="42%" stopColor="#ffd25c" />
          <stop offset="78%" stopColor="#ff9f22" />
          <stop offset="100%" stopColor="#f2751c" />
        </radialGradient>
      </defs>

      {/* a low contact shadow under a restrained, tiered foot */}
      <ellipse cx={SHAMASH_X} cy={745} rx={106} ry={8} fill="rgba(0,0,0,.24)" />
      <path
        d={`M534,744 Q534,732 546,730 H654 Q666,732 666,744 Z`}
        fill="url(#hk-gold)"
        stroke={OUT}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <path d={`M544,733 H656`} stroke="#ffe9a8" strokeWidth={2.6} opacity=".4" strokeLinecap="round" />
      <rect x={554} y={719} width={92} height={11} rx={5.5} fill="url(#hk-goldStem)" stroke={OUT} strokeWidth={2.2} />
      <path
        d={`M568,719 C574,705 585,699 600,699 C615,699 626,705 632,719 Z`}
        fill="url(#hk-gold)"
        stroke={OUT}
        strokeWidth={2.3}
        strokeLinejoin="round"
      />
      <path d={`M580,712 C587,704 593,702 600,702`} fill="none" stroke="#ffe9a8" strokeWidth={2} opacity=".45" strokeLinecap="round" />
      <rect x={589} y={691} width={22} height={10} rx={4} fill="url(#hk-goldStem)" stroke={OUT} strokeWidth={2.2} />

      {/* eight branches: one continuous curve family from the stem to the cups */}
      {[7, 6, 5, 4, 3, 2, 1, 0].map((i) => {
        const x = CUP_X[i]
        const dx = x - SHAMASH_X
        const spread = Math.abs(dx)
        const attachY = 682 - spread * 0.045
        const dip = 8 + spread * 0.04
        const c1x = SHAMASH_X + dx * 0.42
        const c1y = attachY + dip
        const c2x = SHAMASH_X + dx * 0.78
        const d = `M${SHAMASH_X},${attachY} C${c1x},${c1y} ${c2x},604 ${x},590`
        return (
          <g key={i}>
            <path d={d} stroke={OUT} strokeWidth={13} fill="none" strokeLinecap="round" />
            <path d={d} stroke="url(#hk-brassArm)" strokeWidth={9.4} fill="none" strokeLinecap="round" />
            <path d={d} stroke="#f6d778" strokeWidth={3.2} fill="none" strokeLinecap="round" opacity=".58" />
            <path d={d} stroke="#fff0b8" strokeWidth={1.15} fill="none" strokeLinecap="round" opacity=".52" />
          </g>
        )
      })}

      {/* tapered centre shaft, with a mid knop and a small upper collar */}
      <path
        d={`M592,692 C592,650 596,610 596,560 C596,520 594,500 594,486 L606,486 C606,500 604,520 604,560 C604,610 608,650 608,692 Z`}
        fill="url(#hk-goldStem)"
        stroke={OUT}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <path
        d={`M597,684 C597,648 599.5,610 599.5,560 C599.5,520 598,502 598,490`}
        stroke="#fff0b8"
        strokeWidth={1.9}
        opacity=".5"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx={SHAMASH_X} cy={606} rx={13} ry={10} fill="url(#hk-gold)" stroke={OUT} strokeWidth={2.2} />
      <ellipse cx={SHAMASH_X - 2} cy={603} rx={5} ry={3} fill="#ffe9a8" opacity=".55" />
      <ellipse cx={SHAMASH_X} cy={516} rx={9} ry={6.5} fill="url(#hk-gold)" stroke={OUT} strokeWidth={2} />
      <ellipse cx={SHAMASH_X - 1.5} cy={514} rx={3.2} ry={1.8} fill="#ffe9a8" opacity=".55" />

      {/* the shamash's raised holder, joined smoothly to the shaft */}
      <path
        d={`M594,486 L606,486 L610,474 L590,474 Z`}
        fill="url(#hk-goldStem)"
        stroke={OUT}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* eight flared branch cups. Nothing marks which ones take candles. */}
      {CUP_X.map((x, i) => (
        <g key={i}>
          <path
            d={`M${x - 12},573 L${x + 12},573 L${x + 8.5},585 Q${x},590 ${x - 8.5},585 Z`}
            fill="url(#hk-gold)"
            stroke={OUT}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <ellipse cx={x} cy={573.2} rx={11.5} ry={2.8} fill="#7a531c" opacity=".85" />
          <ellipse cx={x} cy={573} rx={11.5} ry={1.4} fill="none" stroke="#ffe9a8" strokeWidth={1} opacity=".55" />
          <rect x={x - 7} y={575.5} width={14} height={3} rx={1.5} fill="#f6d778" opacity=".5" />
          <rect x={x - 3.5} y={585} width={7} height={6} rx={2} fill="url(#hk-goldStem)" stroke={OUT} strokeWidth={1.6} />
        </g>
      ))}

      {/* the raised shamash cup */}
      <g>
        <path
          d={`M${SHAMASH_X - 14},460 L${SHAMASH_X + 14},460 L${SHAMASH_X + 10},473 Q${SHAMASH_X},479 ${SHAMASH_X - 10},473 Z`}
          fill="url(#hk-gold)"
          stroke={OUT}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <ellipse cx={SHAMASH_X} cy={460.2} rx={13.5} ry={3.2} fill="#7a531c" opacity=".85" />
        <ellipse cx={SHAMASH_X} cy={460} rx={13.5} ry={1.5} fill="none" stroke="#ffe9a8" strokeWidth={1} opacity=".55" />
        <rect x={SHAMASH_X - 9} y={462} width={18} height={3.4} rx={1.7} fill="#f6d778" opacity=".5" />
        <rect x={SHAMASH_X - 4} y={473} width={8} height={6} rx={2.5} fill="url(#hk-goldStem)" stroke={OUT} strokeWidth={1.6} />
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
      {/* the body, with a darker right side and a glossy left wax edge */}
      <rect x={x - 9} y={baseY - h} width={18} height={h} rx={7} fill={color} stroke="rgba(0,0,0,.22)" strokeWidth={1.2} />
      <rect x={x + 2.5} y={baseY - h + 5} width={6.5} height={h - 12} rx={3.25} fill="rgba(0,0,0,.12)" />
      <rect x={x - 6.5} y={baseY - h + 5} width={5.5} height={h - 13} rx={2.75} fill="rgba(255,255,255,.46)" />
      <rect x={x - 5} y={baseY - h + 10} width={2} height={h - 30} rx={1} fill="rgba(255,255,255,.4)" />
      {/* rounded wax top and a little drip over the rim */}
      <ellipse cx={x} cy={baseY - h + 1} rx={9} ry={3.2} fill={color} stroke="rgba(0,0,0,.18)" strokeWidth={1} />
      <ellipse cx={x - 2} cy={baseY - h + 0.5} rx={5.5} ry={1.7} fill="#fff" opacity=".32" />
      <path d={`M${x + 4},${baseY - h + 3} Q${x + 7},${baseY - h + 8} ${x + 5},${baseY - h + 12} Q${x + 2.5},${baseY - h + 9} ${x + 4},${baseY - h + 5} Z`} fill={color} opacity=".9" />
      <rect x={x - 9} y={baseY - 16} width={18} height={16} rx={7} fill="rgba(0,0,0,.16)" />
      <line x1={x} y1={baseY - h} x2={x} y2={baseY - h - 9} stroke="#3a2a1d" strokeWidth={2.6} strokeLinecap="round" />
      <line x1={x - 0.6} y1={baseY - h - 2} x2={x - 0.6} y2={baseY - h - 7} stroke="#8a6a45" strokeWidth={0.9} strokeLinecap="round" />
    </g>
  )
}

/** The flame: a glow, a teardrop and a bright core, all gently flickering.
 *  While its candle melts away the flame sinks with it (`sink` = how far the
 *  candle shrinks) and keeps flickering until the wax is gone. */
export function Flame({ x, y, delay, burning, sink = 83 }: { x: number; y: number; delay: number; burning?: boolean; sink?: number }) {
  const art = (
    <>
      <circle cx={x} cy={y - 3} r={40} fill="url(#hk-flameGlow)" />
      <ellipse cx={x} cy={y + 12} rx={5} ry={3} fill="#7fb4ff" opacity=".5" />
      <path
        d={`M${x},${y - 28} C${x + 9.5},${y - 15} ${x + 7.5},${y - 2} ${x},${y + 12} C${x - 7.5},${y - 2} ${x - 9.5},${y - 15} ${x},${y - 28} Z`}
        fill="url(#hk-flameBody)"
      />
      <path
        d={`M${x},${y - 19} C${x + 5.5},${y - 10} ${x + 4.5},${y - 1} ${x},${y + 7} C${x - 4.5},${y - 1} ${x - 5.5},${y - 10} ${x},${y - 19} Z`}
        fill="#fff4bf"
      />
      <path
        d={`M${x},${y - 9} C${x + 2.6},${y - 4} ${x + 2.2},${y} ${x},${y + 3} C${x - 2.2},${y} ${x - 2.6},${y - 4} ${x},${y - 9} Z`}
        fill="#fffef0"
      />
    </>
  )
  if (burning) {
    return (
      <g className="hk-burnflame" style={{ ['--sink' as string]: `${sink}px` }}>
        <g className="hk-flame" style={{ animationDelay: `${delay}s` }}>
          <g className="hk-catch">{art}</g>
        </g>
      </g>
    )
  }
  return (
    <g className="hk-flame" style={{ animationDelay: `${delay}s` }}>
      <g className="hk-catch">{art}</g>
    </g>
  )
}
