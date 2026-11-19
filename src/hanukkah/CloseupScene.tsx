/**
 * The zoomed-in spot: the chosen window or doorway blown up full-frame, the
 * big menorah on the ledge, and the candle ritual.
 *
 * Every interaction carries the real thing — nothing is tapped into place
 * and no flame travels alone:
 *  - drag a whole candle out of the box into a holder. Wrong cups shake the
 *    candle off; nothing marks the right ones, that is the puzzle.
 *  - drag the match to the shamash. It flares when picked up.
 *  - then lift the lit shamash candle itself and touch its flame to each
 *    candle, left to right. The next wick holds a faint ember; a wrong wick
 *    only puffs smoke.
 *
 * All drag zones are generous HTML areas floating over the SVG art, the same
 * trick the sukkah game uses for its objects.
 */

import { useEffect, useRef, useState, type RefObject } from 'react'
import { CANDLE_COLORS, CUP_X, SHAMASH_X, STAGE, TRAY, type Spot } from './layout'
import { Candle, Flame, MenorahArt } from './MenorahArt'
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
  /** A rejected seating: the ghost candle shakes at this cup. */
  reject: { cup: number; id: number } | null
  /** A wrong wick: smoke puffs here. */
  puff: { cup: number; id: number } | null
  /** The wick that may catch next, or null when it is match time / done. */
  nextWick: number | null
  stageRef: RefObject<HTMLDivElement | null>
  onTrayGrab: () => void
  /** Lifting a candle out of its cup: the parent unseats it immediately. */
  onCupGrab: (cup: number) => void
  /** A carried candle released: the parent hit-tests the cups. */
  onCandleDrop: (color: string, clientX: number, clientY: number) => void
  onMatchPickup: () => void
  onMatchDrop: (clientX: number, clientY: number) => void
  onShamashGrab: () => void
  /** The flame's position while the shamash is carried: a mere touch lights
   *  the next wick — there is no letting go. */
  onShamashTouch: (clientX: number, clientY: number) => void
}

export function CloseupScene(props: Props) {
  const {
    spot, subPhase, branchColors, shamashColor, litBranch, shamashLit,
    reject, puff, nextWick, stageRef,
    onTrayGrab, onCupGrab, onCandleDrop, onMatchPickup, onMatchDrop, onShamashGrab, onShamashTouch,
  } = props

  /** The touch handler reads live lighting state, so the drag listener must
   *  always call the latest one, not the one captured when grabbed. */
  const onShamashTouchRef = useRef(onShamashTouch)
  onShamashTouchRef.current = onShamashTouch

  /** A candle in the child's hand (from the tray or lifted off the menorah). */
  const [dragCandle, setDragCandle] = useState<{ x: number; y: number; color: string } | null>(null)
  const [dragMatch, setDragMatch] = useState<{ x: number; y: number } | null>(null)
  /** The lit shamash, carried flame-and-all to the other candles. */
  const [dragShamash, setDragShamash] = useState<{ x: number; y: number } | null>(null)

  /** When the last candle catches while the shamash is still held, it glides
   *  home and keeps burning — it never goes out mid-air. */
  const [returning, setReturning] = useState<{ dx: number; dy: number; animating: boolean } | null>(null)

  // capture where the hand is the moment the night completes
  useEffect(() => {
    if (subPhase === 'burning' && dragShamash) {
      setReturning({ dx: dragShamash.x - SHAMASH_X, dy: dragShamash.y + 56 - 460, animating: false })
    }
    // dragShamash is read at the flip only; the flame then travels without it.
  }, [subPhase])

  // kick off the glide on the next frame so the transition runs
  useEffect(() => {
    if (!returning || returning.animating) return
    const id = requestAnimationFrame(() => setReturning({ dx: 0, dy: 0, animating: true }))
    return () => cancelAnimationFrame(id)
  }, [returning])

  // once it lands, the seated shamash takes over
  useEffect(() => {
    if (!returning?.animating) return
    const t = window.setTimeout(() => setReturning(null), 450)
    return () => window.clearTimeout(t)
  }, [returning])

  // a night jumped mid-celebration clears any stray glide
  useEffect(() => {
    if (subPhase === 'candles') setReturning(null)
  }, [subPhase])

  const toStage = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return null
    const s = rect.width / STAGE.w
    return { x: (clientX - rect.left) / s, y: (clientY - rect.top) / s }
  }

  /** Window listeners like YardItem: works with mouse, pen and touch. */
  function startDrag(
    e: React.PointerEvent,
    begin: () => void,
    follow: (p: { x: number; y: number }) => void,
    end: (clientX: number, clientY: number) => void,
    touch?: (clientX: number, clientY: number) => void,
  ) {
    e.preventDefault()
    const p = toStage(e.clientX, e.clientY)
    if (p) follow(p)
    begin()

    const move = (ev: PointerEvent) => {
      const q = toStage(ev.clientX, ev.clientY)
      if (q) follow(q)
      if (touch) touch(ev.clientX, ev.clientY)
    }
    const finish = (ev: PointerEvent) => {
      cleanup()
      setDragCandle(null)
      setDragMatch(null)
      setDragShamash(null)
      end(ev.clientX, ev.clientY)
    }
    const cancel = () => {
      cleanup()
      setDragCandle(null)
      setDragMatch(null)
      setDragShamash(null)
    }
    const cleanup = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', finish)
      window.removeEventListener('pointercancel', cancel)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', finish)
    window.addEventListener('pointercancel', cancel)
  }

  function grabTrayCandle(e: React.PointerEvent<HTMLDivElement>, color: string) {
    startDrag(
      e,
      onTrayGrab,
      (p) => setDragCandle({ ...p, color }),
      (cx, cy) => onCandleDrop(color, cx, cy),
    )
  }

  function grabSeatedCandle(e: React.PointerEvent<HTMLDivElement>, cup: number) {
    const color = cup === 8 ? shamashColor : branchColors[cup]
    if (!color) return
    startDrag(
      e,
      () => onCupGrab(cup),
      (p) => setDragCandle({ ...p, color }),
      (cx, cy) => onCandleDrop(color, cx, cy),
    )
  }

  function grabShamash(e: React.PointerEvent<HTMLDivElement>) {
    // Lighting happens on touch, not on release: end is a no-op.
    startDrag(
      e,
      onShamashGrab,
      setDragShamash,
      () => {},
      (cx, cy) => onShamashTouchRef.current(cx, cy),
    )
  }

  function grabMatch(e: React.PointerEvent<HTMLDivElement>) {
    startDrag(e, onMatchPickup, setDragMatch, onMatchDrop)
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
          <linearGradient id="hk-doorGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe9b0" />
            <stop offset="55%" stopColor="#f6c877" />
            <stop offset="100%" stopColor="#d99a4e" />
          </linearGradient>
        </defs>

        {/* the room wall behind */}
        <rect width={STAGE.w} height={STAGE.h} fill="url(#hk-wall)" />

        {/* the opening we chose, full frame */}
        {spot === 'door' ? (
          <g>
            {/* we are out on the walkway: the street behind the menorah, the
                house front and its open, glowing door to the right */}
            <StreetView x={0} y={0} w={880} h={700} night={false} door warmSpill={false} people="none" seed={3} />
            {/* the house front, right of the menorah */}
            <rect x={880} y={0} width={320} height={760} fill="#e7d2ac" />
            <rect x={880} y={0} width={320} height={12} fill="#c9ae86" />
            {/* the open door: warm interior light behind the reveal */}
            <rect x={920} y={140} width={230} height={620} fill="#6b4a2a" />
            <rect x={926} y={146} width={218} height={614} fill="url(#hk-doorGlow)" />
            {/* lintel and posts */}
            <rect x={880} y={108} width={320} height={34} rx={4} fill="#a9713c" stroke={WOOD_DARK} strokeWidth={2.5} />
            <rect x={880} y={140} width={40} height={620} fill="#a9713c" stroke={WOOD_DARK} strokeWidth={2.5} />
            <rect x={1150} y={140} width={50} height={620} fill="#a9713c" stroke={WOOD_DARK} strokeWidth={2.5} />
            {/* the mezuzah, high on the far post — the right of those walking in */}
            <g data-mezuzah transform="rotate(-12 1175 235)">
              <rect x={1166} y={208} width={18} height={54} rx={4.5} fill="#3d2c1c" stroke="#241708" strokeWidth={2.2} />
              <rect x={1171} y={216} width={8} height={38} rx={3.5} fill="#5a4228" />
            </g>
            {/* the near walkway the camera stands on */}
            <rect x={0} y={700} width={1200} height={60} fill="#b8c3d9" />
            <rect x={0} y={700} width={1200} height={5} fill="#cdd6e4" />
            <g stroke="#93a0b8" strokeWidth={2.5} opacity=".8">
              <line x1={150} y1={700} x2={30} y2={760} />
              <line x1={420} y1={700} x2={385} y2={760} />
              <line x1={690} y1={700} x2={725} y2={760} />
              <line x1={960} y1={700} x2={1090} y2={760} />
            </g>
            {/* the threshold where the door meets the walkway, light spilling out */}
            <rect x={880} y={742} width={320} height={18} rx={3} fill="#8f6a3d" stroke={WOOD_DARK} strokeWidth={2} />
            <ellipse cx={1015} cy={738} rx={150} ry={20} fill="url(#hk-warmSpill)" opacity=".55" />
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

        {/* the windowsill ledge — window spots only. At the door there is no
            sill: the street runs past the frame and the menorah stands out
            on its stool. */}
        {spot !== 'door' && (
          <g>
            <rect x={0} y={SILL_Y} width={STAGE.w} height={10} fill="#c49a63" />
            <rect x={0} y={SILL_Y + 10} width={STAGE.w} height={16} fill="#8f6a3d" />
            <ellipse cx={SHAMASH_X} cy={SILL_Y + 8} rx={130} ry={8} fill="rgba(0,0,0,.18)" />
          </g>
        )}

        {/* the stool up close, standing on the near walkway in the foreground:
            the menorah stands on it, outdoors */}
        {spot === 'door' && (
          <g data-stool>
            <ellipse cx={600} cy={754} rx={200} ry={9} fill="rgba(0,0,0,.22)" />
            <rect x={470} y={712} width={32} height={30} rx={3} fill="#8f5a2d" stroke={WOOD_DARK} strokeWidth={2} />
            <rect x={698} y={712} width={32} height={30} rx={3} fill="#8f5a2d" stroke={WOOD_DARK} strokeWidth={2} />
            <rect x={430} y={739} width={340} height={12} rx={4} fill="#c49a63" stroke={WOOD_DARK} strokeWidth={2.5} />
            <rect x={430} y={751} width={340} height={8} fill="#8f6a3d" />
            <ellipse cx={600} cy={747} rx={80} ry={4} fill="rgba(0,0,0,.18)" />
          </g>
        )}

        {/* soft warm room light so the menorah reads against the dusk — at
            the window. Out by the door, the street's own light does the job
            and the warm tint only muddied the gold on gold */}
        {spot !== 'door' && (
          <ellipse cx={600} cy={560} rx={480} ry={260} fill="url(#hk-warmSpill)" opacity=".16" />
        )}

        {/* the candle box sits on the ledge: an endless supply of each colour */}
        <g>
          <rect x={TRAY.x - 6} y={700} width={CANDLE_COLORS.length * 31 + 14} height={38} rx={8} fill="#a9713c" stroke={WOOD_DARK} strokeWidth={2.5} />
          <rect x={TRAY.x - 6} y={700} width={CANDLE_COLORS.length * 31 + 14} height={8} rx={4} fill="#c49a63" opacity=".8" />
          {CANDLE_COLORS.map((c, i) => {
            const x = TRAY.x + 6 + i * 31
            return (
              <g key={c.id}>
                <rect x={x} y={662} width={20} height={44} rx={7} fill={c.hex} stroke="rgba(0,0,0,.2)" strokeWidth={1.4} />
                <rect x={x + 3.5} y={668} width={5} height={32} rx={2.5} fill="rgba(255,255,255,.4)" />
                <line x1={x + 10} y1={662} x2={x + 10} y2={654} stroke="#3a2a1d" strokeWidth={2.4} strokeLinecap="round" />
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
              <g>
                <line x1={1016} y1={676} x2={1082} y2={622} stroke="#c49a63" strokeWidth={7} strokeLinecap="round" />
                <line x1={1016} y1={676} x2={1082} y2={622} stroke="#8f5a2d" strokeWidth={2.4} strokeLinecap="round" />
                <circle cx={1085} cy={619} r={8} fill="#d94f3d" stroke="#8f2d38" strokeWidth={2} />
              </g>
            )}
          </g>
        )}

        {/* the menorah. While the shamash itself is being carried, its cup
            shows empty — the child is holding the lit candle. While it
            glides home after the last catch, the traveller renders in its
            place, flame still burning. */}
        <MenorahArt
          cx={SHAMASH_X}
          baseY={SILL_Y}
          s={1}
          branch={branchColors}
          shamash={dragShamash && !burning ? null : returning ? null : shamashColor}
          litBranch={litBranch}
          shamashLit={shamashLit}
          burning={burning}
        />

        {/* the ember on the wick that may catch next — it stays lit while the
            shamash is carried, because it is the target */}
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

        {/* smoke where the shamash touched the wrong wick */}
        {puff && (
          <g key={`puff-${puff.id}`} className="hk-puff">
            <circle cx={CUP_X[puff.cup]} cy={470} r={7} fill="#c3c9d4" opacity=".85" />
            <circle cx={CUP_X[puff.cup] - 8} cy={478} r={5} fill="#c3c9d4" opacity=".7" />
            <circle cx={CUP_X[puff.cup] + 8} cy={476} r={4} fill="#c3c9d4" opacity=".7" />
          </g>
        )}

        {/* a whole candle, carried from the box or lifted off the menorah */}
        {dragCandle && (
          <g style={{ filter: 'drop-shadow(0 16px 12px rgba(0,0,0,.35))' }}>
            <Candle x={dragCandle.x} baseY={dragCandle.y + 44} h={88} color={dragCandle.color} burning={false} />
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

        {/* the lit shamash itself, carried to each wick. It tips at an angle
            while lighting: the pivot is the flame, so the fire stays on the
            wick and the candle leans back toward the menorah. Once the last
            candle catches it is no longer in the child's hand. */}
        {dragShamash && !burning && (
          <g style={{ filter: 'drop-shadow(0 16px 12px rgba(0,0,0,.35))' }}>
            {(() => {
              const tilt = Math.max(-22, Math.min(22, (dragShamash.x - SHAMASH_X) / 7))
              return (
                <g transform={`rotate(${tilt.toFixed(1)} ${dragShamash.x} ${(dragShamash.y - 65).toFixed(1)})`}>
                  <Candle x={dragShamash.x} baseY={dragShamash.y + 56} h={112} color={shamashColor ?? '#f5c542'} burning={false} />
                  <Flame x={dragShamash.x} y={dragShamash.y - 65} delay={0} />
                </g>
              )
            })()}
          </g>
        )}
        {/* the shamash gliding home after the last candle caught: it keeps
            burning the whole way, and the seated one takes over on landing */}
        {returning && (
          <g
            style={{
              transform: `translate(${returning.dx}px, ${returning.dy}px)`,
              transition: returning.animating ? 'transform 400ms ease-out' : 'none',
              filter: 'drop-shadow(0 10px 8px rgba(0,0,0,.3))',
            }}
          >
            <Candle x={SHAMASH_X} baseY={460} h={112} color={shamashColor ?? '#f5c542'} burning={false} />
            <Flame x={SHAMASH_X} y={339} delay={0.05} />
          </g>
        )}
      </svg>

      {/* ---------------- drag zones (HTML, generous) ---------------- */}
      {candlePhase && (
        <>
          {/* candles in the box */}
          {CANDLE_COLORS.map((c, i) => (
            <div
              key={c.id}
              aria-label={c.label}
              onPointerDown={(e) => grabTrayCandle(e, c.hex)}
              className="absolute touch-none rounded-xl"
              style={{ left: TRAY.x + i * 31, top: 626, width: 26, height: 82, cursor: 'grab' }}
            />
          ))}
          {/* candles already seated, ready to be lifted out again */}
          {CUP_X.map((x, i) =>
            branchColors[i] ? (
              <div
                key={i}
                aria-label={`Candle ${i + 1}`}
                onPointerDown={(e) => grabSeatedCandle(e, i)}
                className="absolute touch-none rounded-lg"
                style={{ left: x - 30, top: 462, width: 60, height: 136, cursor: 'grab' }}
              />
            ) : null,
          )}
          {shamashColor && (
            <div
              aria-label="Shamash candle"
              onPointerDown={(e) => grabSeatedCandle(e, 8)}
              className="absolute touch-none rounded-lg"
              style={{ left: SHAMASH_X - 44, top: 292, width: 88, height: 196, cursor: 'grab' }}
            />
          )}
        </>
      )}

      {/* the match */}
      {lightPhase && !shamashLit && (
        <div
          aria-label="Match"
          onPointerDown={grabMatch}
          className="absolute touch-none rounded-full"
          style={{ left: 962, top: 588, width: 170, height: 110, cursor: 'grab' }}
        />
      )}

      {/* the lit shamash candle, once the match has done its job */}
      {lightPhase && shamashLit && nextWick !== null && (
        <div
          aria-label="Lit shamash candle"
          onPointerDown={grabShamash}
          className="absolute touch-none rounded-lg"
          style={{ left: SHAMASH_X - 48, top: 288, width: 96, height: 200, cursor: 'grab' }}
        />
      )}
    </div>
  )
}
