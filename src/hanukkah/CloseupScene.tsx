/**
 * The zoomed-in spot: the chosen window or doorway blown up full-frame, the
 * big menorah on the ledge, and the candle ritual.
 *
 * Three interactions, all wordless:
 *  - tap a colour in the tray, tap a cup. Wrong cups shake the candle off;
 *    there is nothing drawn to give the right cups away.
 *  - drag the match to the shamash. It flares when picked up.
 *  - then drag the shamash's flame to each candle, left to right. The next
 *    wick holds a faint ember; a wrong wick only puffs smoke.
 *
 * All tap and drag targets are generous HTML zones floating over the SVG art,
 * the same trick the sukkah game uses for its objects.
 */

import { useState, type RefObject } from 'react'
import { CANDLE_COLORS, CUP_X, SHAMASH_X, STAGE, TRAY, type Spot } from './layout'
import { Flame, MenorahArt } from './MenorahArt'
import { StreetView } from './RoomScene'

const WOOD_DARK = '#6b4a2a'
const SILL_Y = 744

interface Props {
  spot: Spot
  subPhase: 'candles' | 'light' | 'burning'
  branchColors: (string | null)[]
  shamashColor: string | null
  litBranch: boolean[]
  shamashLit: boolean
  selectedColor: string | null
  /** A rejected seating: the ghost candle shakes at this cup. */
  reject: { cup: number; id: number } | null
  /** A wrong wick: smoke puffs here. */
  puff: { cup: number; id: number } | null
  /** The wick that may catch next, or null when it is match time / done. */
  nextWick: number | null
  stageRef: RefObject<HTMLDivElement | null>
  onPickColor: (hex: string) => void
  /** cup: 0-7 branches, 8 shamash. */
  onCupTap: (cup: number) => void
  onMatchPickup: () => void
  onMatchDrop: (clientX: number, clientY: number) => void
  onFlamePickup: () => void
  onFlameDrop: (clientX: number, clientY: number) => void
}

export function CloseupScene(props: Props) {
  const {
    spot, subPhase, branchColors, shamashColor, litBranch, shamashLit,
    selectedColor, reject, puff, nextWick, stageRef,
    onPickColor, onCupTap, onMatchPickup, onMatchDrop, onFlamePickup, onFlameDrop,
  } = props

  const [dragMatch, setDragMatch] = useState<{ x: number; y: number } | null>(null)
  const [dragFlame, setDragFlame] = useState<{ x: number; y: number } | null>(null)

  const toStage = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return null
    const s = rect.width / STAGE.w
    return { x: (clientX - rect.left) / s, y: (clientY - rect.top) / s }
  }

  /** Window listeners like YardItem: works with mouse, pen and touch. */
  function startDrag(kind: 'match' | 'flame', e: React.PointerEvent) {
    e.preventDefault()
    const setPos = kind === 'match' ? setDragMatch : setDragFlame
    const move = (ev: PointerEvent) => {
      const p = toStage(ev.clientX, ev.clientY)
      if (p) setPos(p)
    }
    const finish = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', finish)
      window.removeEventListener('pointercancel', cancel)
      setPos(null)
      if (kind === 'match') onMatchDrop(ev.clientX, ev.clientY)
      else onFlameDrop(ev.clientX, ev.clientY)
    }
    const cancel = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', finish)
      window.removeEventListener('pointercancel', cancel)
      setPos(null)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', finish)
    window.addEventListener('pointercancel', cancel)
    const p = toStage(e.clientX, e.clientY)
    if (p) setPos(p)
    if (kind === 'match') onMatchPickup()
    else onFlamePickup()
  }

  const candlePhase = subPhase === 'candles'
  const lightPhase = subPhase === 'light'
  const burning = subPhase === 'burning'

  return (
    <div className="absolute inset-0">
      <svg viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} width={STAGE.w} height={STAGE.h} className="absolute inset-0">
        <defs>
          <linearGradient id="hk-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#efe0c4" />
            <stop offset="100%" stopColor="#d9c39c" />
          </linearGradient>
          {/* the same street gradients RoomScene defines; the two scenes never
              render at once, so the ids never collide */}
          <linearGradient id="hk-streetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2c3a66" />
            <stop offset="50%" stopColor="#5c5488" />
            <stop offset="74%" stopColor="#a06a63" />
            <stop offset="100%" stopColor="#d9a06a" />
          </linearGradient>
          <linearGradient id="hk-streetSkyN" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b1330" />
            <stop offset="60%" stopColor="#1a2444" />
            <stop offset="100%" stopColor="#2c3352" />
          </linearGradient>
          <radialGradient id="hk-lampGlow">
            <stop offset="0%" stopColor="#ffd97a" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#ffd97a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hk-warmSpill">
            <stop offset="0%" stopColor="#ffca6b" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#ffca6b" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ffca6b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* the room wall behind */}
        <rect width={STAGE.w} height={STAGE.h} fill="url(#hk-wall)" />

        {/* the opening we chose, full frame */}
        {spot === 'door' ? (
          <g>
            <rect x={128} y={-10} width={944} height={SILL_Y + 10} rx={6} fill="#a9713c" stroke={WOOD_DARK} strokeWidth={3} />
            <StreetView x={144} y={6} w={912} h={SILL_Y - 6} night={false} door warmSpill={false} people="none" seed={3} />
          </g>
        ) : (
          <g>
            <rect x={128} y={12} width={944} height={SILL_Y - 12} rx={6} fill="#a9713c" stroke={WOOD_DARK} strokeWidth={3} />
            <StreetView x={144} y={28} w={912} h={SILL_Y - 34} night={false} door={false} warmSpill={false} people="none" seed={3} />
            <g stroke={WOOD_DARK} strokeWidth={6}>
              <line x1={448} y1={28} x2={448} y2={SILL_Y - 6} />
              <line x1={752} y1={28} x2={752} y2={SILL_Y - 6} />
              <line x1={144} y1={264} x2={1056} y2={264} />
              <line x1={144} y1={500} x2={1056} y2={500} />
            </g>
            <g stroke="#c49a63" strokeWidth={2} opacity=".9">
              <line x1={448} y1={30} x2={448} y2={SILL_Y - 8} />
              <line x1={752} y1={30} x2={752} y2={SILL_Y - 8} />
              <line x1={146} y1={264} x2={1054} y2={264} />
              <line x1={146} y1={500} x2={1054} y2={500} />
            </g>
            <polygon points="170,712 220,712 260,60 210,60" fill="#fff" opacity=".1" />
          </g>
        )}

        {/* the ledge the menorah stands on */}
        <rect x={0} y={SILL_Y} width={STAGE.w} height={10} fill="#c49a63" />
        <rect x={0} y={SILL_Y + 10} width={STAGE.w} height={16} fill="#8f6a3d" />
        <ellipse cx={SHAMASH_X} cy={SILL_Y + 8} rx={130} ry={8} fill="rgba(0,0,0,.18)" />

        {/* soft warm room light so the menorah reads against the dusk */}
        <ellipse cx={600} cy={560} rx={480} ry={260} fill="url(#hk-warmSpill)" opacity=".16" />

        {/* the candle tray sits on the ledge */}
        <g>
          <rect x={TRAY.x - 6} y={700} width={CANDLE_COLORS.length * 31 + 14} height={38} rx={8} fill="#a9713c" stroke={WOOD_DARK} strokeWidth={2.5} />
          <rect x={TRAY.x - 6} y={700} width={CANDLE_COLORS.length * 31 + 14} height={8} rx={4} fill="#c49a63" opacity=".8" />
          {CANDLE_COLORS.map((c, i) => {
            const x = TRAY.x + 6 + i * 31
            const isSel = selectedColor === c.hex
            return (
              <g key={c.id} style={{ transform: isSel ? 'translateY(-12px)' : 'none', transition: 'transform .18s ease' }}>
                <rect x={x} y={662} width={20} height={44} rx={7} fill={c.hex} stroke="rgba(0,0,0,.2)" strokeWidth={1.4} />
                <rect x={x + 3.5} y={668} width={5} height={32} rx={2.5} fill="rgba(255,255,255,.4)" />
                <line x1={x + 10} y1={662} x2={x + 10} y2={654} stroke="#3a2a1d" strokeWidth={2.4} strokeLinecap="round" />
                {isSel && <ellipse cx={x + 10} cy={714} rx={13} ry={3.5} fill="rgba(0,0,0,.22)" />}
              </g>
            )
          })}
        </g>

        {/* the matchbox, once every candle is set */}
        {lightPhase && !shamashLit && (
          <g>
            <circle cx={1052} cy={668} r={54} fill="url(#hk-lampGlow)" className="hk-glow-pulse" />
            <rect x={976} y={656} width={152} height={46} rx={7} fill="#b8703f" stroke={WOOD_DARK} strokeWidth={2.5} />
            <rect x={990} y={668} width={124} height={22} rx={5} fill="#d98a55" stroke={WOOD_DARK} strokeWidth={1.8} />
            {!dragMatch && (
              <g style={{ cursor: 'grab' }}>
                <line x1={1016} y1={676} x2={1082} y2={622} stroke="#c49a63" strokeWidth={7} strokeLinecap="round" />
                <line x1={1016} y1={676} x2={1082} y2={622} stroke="#8f5a2d" strokeWidth={2.4} strokeLinecap="round" />
                <circle cx={1085} cy={619} r={8} fill="#d94f3d" stroke="#8f2d38" strokeWidth={2} />
              </g>
            )}
          </g>
        )}

        {/* the menorah */}
        <MenorahArt
          cx={SHAMASH_X}
          baseY={SILL_Y}
          s={1}
          branch={branchColors}
          shamash={shamashColor}
          litBranch={litBranch}
          shamashLit={shamashLit}
          burning={burning}
        />

        {/* the ember on the wick that may catch next */}
        {nextWick !== null && lightPhase && shamashLit && (
          <g className="hk-ember">
            <circle cx={CUP_X[nextWick]} cy={462} r={12} fill="url(#hk-lampGlow)" />
            <circle cx={CUP_X[nextWick]} cy={462} r={4.5} fill="#ff9d2e" />
          </g>
        )}

        {/* a ghost candle shakes off a cup that is not for tonight */}
        {reject && !burning && (
          <g key={`rej-${reject.id}`} className="hk-reject">
            {reject.cup === 8 ? (
              <rect x={SHAMASH_X - 9} y={348} width={18} height={112} rx={7} fill="rgba(255,255,255,.55)" stroke="rgba(0,0,0,.18)" strokeWidth={1.4} />
            ) : (
              <rect x={CUP_X[reject.cup] - 9} y={485} width={18} height={88} rx={7} fill="rgba(255,255,255,.55)" stroke="rgba(0,0,0,.18)" strokeWidth={1.4} />
            )}
          </g>
        )}

        {/* smoke where a flame touched the wrong wick */}
        {puff && (
          <g key={`puff-${puff.id}`} className="hk-puff">
            <circle cx={CUP_X[puff.cup]} cy={470} r={7} fill="#c3c9d4" opacity=".85" />
            <circle cx={CUP_X[puff.cup] - 8} cy={478} r={5} fill="#c3c9d4" opacity=".7" />
            <circle cx={CUP_X[puff.cup] + 8} cy={476} r={4} fill="#c3c9d4" opacity=".7" />
          </g>
        )}

        {/* the match, carried to the shamash */}
        {dragMatch && (
          <g>
            <line x1={dragMatch.x - 60} y1={dragMatch.y + 44} x2={dragMatch.x - 8} y2={dragMatch.y + 6} stroke="#c49a63" strokeWidth={7} strokeLinecap="round" />
            <line x1={dragMatch.x - 60} y1={dragMatch.y + 44} x2={dragMatch.x - 8} y2={dragMatch.y + 6} stroke="#8f5a2d" strokeWidth={2.4} strokeLinecap="round" />
            <circle cx={dragMatch.x - 5} cy={dragMatch.y + 2} r={8} fill="#d94f3d" stroke="#8f2d38" strokeWidth={2} />
            <Flame x={dragMatch.x - 5} y={dragMatch.y - 8} delay={0} />
          </g>
        )}

        {/* the shamash flame, carried to a wick */}
        {dragFlame && (
          <g>
            <Flame x={dragFlame.x} y={dragFlame.y} delay={0} />
          </g>
        )}
      </svg>

      {/* ---------------- tap and drag zones (HTML, generous) ---------------- */}
      {candlePhase && (
        <>
          {/* tray colours */}
          {CANDLE_COLORS.map((c, i) => (
            <button
              key={c.id}
              aria-label={c.label}
              onClick={() => onPickColor(c.hex)}
              className="absolute touch-none rounded-xl"
              style={{
                left: TRAY.x + i * 31,
                top: 636,
                width: 26,
                height: 70,
                cursor: 'pointer',
                outline: selectedColor === c.hex ? '3px solid #f6d778' : 'none',
                outlineOffset: 3,
              }}
            />
          ))}
          {/* the nine cups */}
          {CUP_X.map((x, i) => (
            <button
              key={i}
              aria-label={branchColors[i] ? `Remove candle ${i + 1}` : 'Candle holder'}
              onClick={() => onCupTap(i)}
              className="absolute touch-none rounded-lg"
              style={{ left: x - 30, top: 470, width: 60, height: 128, cursor: 'pointer' }}
            />
          ))}
          <button
            aria-label="Shamash holder"
            onClick={() => onCupTap(8)}
            className="absolute touch-none rounded-lg"
            style={{ left: SHAMASH_X - 44, top: 296, width: 88, height: 190, cursor: 'pointer' }}
          />
        </>
      )}

      {/* the match */}
      {lightPhase && !shamashLit && (
        <div
          aria-label="Match"
          onPointerDown={(e) => startDrag('match', e)}
          className="absolute touch-none rounded-full"
          style={{ left: 962, top: 588, width: 170, height: 110, cursor: 'grab' }}
        />
      )}

      {/* the shamash's flame, once lit */}
      {lightPhase && shamashLit && nextWick !== null && (
        <div
          aria-label="Shamash flame"
          onPointerDown={(e) => startDrag('flame', e)}
          className="absolute touch-none rounded-full"
          style={{ left: SHAMASH_X - 64, top: 278, width: 128, height: 128, cursor: 'grab' }}
        />
      )}
    </div>
  )
}
