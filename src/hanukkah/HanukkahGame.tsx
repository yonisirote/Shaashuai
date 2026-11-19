/**
 * Light the Menorah — the Hanukkah game.
 *
 * One session walks a child through all eight nights, in four movements:
 *
 *   place   → carry the menorah somewhere the street can see it: a window
 *             sill or the open doorway. Interior spots get the amber "not
 *             here"; there is no red, the menorah is never the wrong object.
 *   zoom    → the chosen spot fills the screen.
 *   closeup → night n: tap a colour, tap a cup (the n rightmost, and nothing
 *             marks them), then the match lights the shamash, then the flame
 *             visits each candle left to right.
 *   finale  → night eight lit: back to the room. Snow, the street in the
 *             dark, neighbours stopping at the window, and Maoz Tzur.
 *
 * The same rules as the sukkah game: no words, no fail state, the ↺ button
 * only ever restarts the current night.
 */

import { useEffect, useRef, useState } from 'react'
import { distanceSq, inRect } from '../game/layout'
import { setMuted, sfx } from '../lib/sound'
import { CloseupScene } from './CloseupScene'
import { MenorahArt } from './MenorahArt'
import { RoomScene } from './RoomScene'
import {
  COUCH,
  CUP_X,
  LAST_NIGHT,
  MENORAH_START,
  ROOM_TOP,
  SHAMASH_X,
  SIDEBOARD,
  SPOTS,
  SPOT_BY_ID,
  STAGE,
  TABLE,
  WICK,
  cupsForNight,
  type Spot,
} from './layout'

type Phase = 'place' | 'zoom' | 'closeup' | 'finale'
type SubPhase = 'candles' | 'light' | 'burning'

const EMPTY_BRANCH = (): (string | null)[] => Array.from({ length: 8 }, () => null)
const EMPTY_LIT = (): boolean[] => Array.from({ length: 8 }, () => false)

export default function HanukkahGame() {
  const [scale, setScale] = useState(1)
  const [phase, setPhase] = useState<Phase>('place')
  const [spot, setSpot] = useState<Spot | null>(null)
  const [night, setNight] = useState(1)
  const [subPhase, setSubPhase] = useState<SubPhase>('candles')
  const [branchColors, setBranchColors] = useState<(string | null)[]>(EMPTY_BRANCH)
  const [shamashColor, setShamashColor] = useState<string | null>(null)
  const [litBranch, setLitBranch] = useState<boolean[]>(EMPTY_LIT)
  const [shamashLit, setShamashLit] = useState(false)
  const [reject, setReject] = useState<{ cup: number; id: number } | null>(null)
  const [puff, setPuff] = useState<{ cup: number; id: number } | null>(null)
  const [burst, setBurst] = useState<{ x: number; y: number; kind: 'good' | 'hint'; id: number } | null>(null)
  const [carrying, setCarrying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [finaleColors, setFinaleColors] = useState<{
    branch: (string | null)[]
    shamash: string | null
    litBranch: boolean[]
    shamashLit: boolean
  } | null>(null)

  const stageRef = useRef<HTMLDivElement>(null)
  const burstTimer = useRef<number | null>(null)
  const rejectTimer = useRef<number | null>(null)
  const puffTimer = useRef<number | null>(null)
  const sequenceTimer = useRef<number | null>(null)

  const nightCups = cupsForNight(night)
  const litCount = nightCups.filter((i) => litBranch[i]).length
  const allSeated = shamashColor !== null && nightCups.every((i) => branchColors[i] !== null)
  const allLit = allSeated && shamashLit && litCount === night
  const nextWick = phase === 'closeup' && subPhase === 'light' && shamashLit && !allLit ? nightCups[litCount] : null

  // Fit the fixed 1200x760 stage to whatever screen we are on.
  useEffect(() => {
    const fit = () => {
      setScale(Math.min(window.innerWidth / STAGE.w, window.innerHeight / STAGE.h) * 0.99)
    }
    fit()
    window.addEventListener('resize', fit)
    window.addEventListener('orientationchange', fit)
    return () => {
      window.removeEventListener('resize', fit)
      window.removeEventListener('orientationchange', fit)
    }
  }, [])

  // The zoom into the chosen spot.
  useEffect(() => {
    if (phase !== 'zoom') return
    const t = window.setTimeout(() => setPhase('closeup'), 900)
    return () => window.clearTimeout(t)
  }, [phase])

  // Every candle is set: the match appears.
  useEffect(() => {
    if (phase === 'closeup' && subPhase === 'candles' && allSeated) setSubPhase('light')
  }, [phase, subPhase, allSeated])

  // Night eight, fully lit: the street comes to look.
  useEffect(() => {
    if (phase !== 'finale') return
    const t = window.setTimeout(() => sfx.maozTzur(), 450)
    return () => window.clearTimeout(t)
  }, [phase])

  useEffect(
    () => () => {
      for (const t of [burstTimer, rejectTimer, puffTimer, sequenceTimer]) {
        if (t.current) window.clearTimeout(t.current)
      }
    },
    [],
  )

  // ------------------------------------------------------------ placement

  function flash(x: number, y: number, kind: 'good' | 'hint') {
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    setBurst({ x, y, kind, id: Date.now() })
    burstTimer.current = window.setTimeout(() => setBurst(null), 950)
  }

  function toStage(clientX: number, clientY: number) {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return null
    const s = rect.width / STAGE.w
    return { x: (clientX - rect.left) / s, y: (clientY - rect.top) / s }
  }

  function handleMenorahDrop(clientX: number, clientY: number) {
    setCarrying(false)
    if (phase !== 'place') return
    const p = toStage(clientX, clientY)
    if (!p) return

    // Tempting interior spots come first: the table under the window, the
    // couch, the sideboard where it started. Amber, never red.
    if (inRect(TABLE, p.x, p.y) || inRect(COUCH, p.x, p.y) || inRect(SIDEBOARD, p.x, p.y)) {
      sfx.hint()
      flash(p.x, p.y, 'hint')
      return
    }

    const hit = SPOTS.find((sp) => inRect(sp.zone, p.x, p.y))
    if (hit) {
      sfx.correct()
      flash(p.x, p.y, 'good')
      setSpot(hit.id)
      setPhase('zoom')
      return
    }

    // Anywhere else inside: the street cannot see it here either.
    if (p.y > ROOM_TOP) {
      sfx.hint()
      flash(p.x, p.y, 'hint')
    }
    // Above the room line: quietly put it back, like the sukkah's grass.
  }

  // ------------------------------------------------------------ candles

  function pushReject(cup: number) {
    if (rejectTimer.current) window.clearTimeout(rejectTimer.current)
    setReject({ cup, id: Date.now() })
    rejectTimer.current = window.setTimeout(() => setReject(null), 620)
  }

  function pushPuff(cup: number) {
    if (puffTimer.current) window.clearTimeout(puffTimer.current)
    setPuff({ cup, id: Date.now() })
    puffTimer.current = window.setTimeout(() => setPuff(null), 850)
  }

  function clearNight() {
    setBranchColors(EMPTY_BRANCH())
    setShamashColor(null)
    setLitBranch(EMPTY_LIT())
    setShamashLit(false)
    setReject(null)
    setPuff(null)
    if (sequenceTimer.current) window.clearTimeout(sequenceTimer.current)
  }

  /** Which cup a stage point is over, if any. 8 is the shamash. */
  function cupAt(p: { x: number; y: number }): number | null {
    let best: number | null = null
    let bestDx = Number.POSITIVE_INFINITY
    if (Math.abs(p.x - SHAMASH_X) < 64 && p.y >= 292 && p.y <= 486) {
      best = 8
      bestDx = Math.abs(p.x - SHAMASH_X)
    }
    for (let i = 0; i < 8; i++) {
      const dx = Math.abs(p.x - CUP_X[i])
      if (dx < 56 && p.y >= 455 && p.y <= 605 && dx < bestDx) {
        best = i
        bestDx = dx
      }
    }
    return best
  }

  /** A whole candle was released: seat it in a cup, or it goes back to the box. */
  function onCandleDrop(color: string, clientX: number, clientY: number) {
    if (phase !== 'closeup' || subPhase !== 'candles') return
    const p = toStage(clientX, clientY)
    if (!p) return

    const cup = cupAt(p)
    if (cup === null) return // dropped nowhere useful: back to the box, quietly

    if (cup === 8) {
      if (shamashColor) {
        sfx.hint()
        pushReject(8)
        return
      }
      setShamashColor(color)
      sfx.candleSeat()
      return
    }

    if (branchColors[cup]) {
      sfx.hint()
      pushReject(cup)
      return
    }
    // Nothing says which cups are for tonight: the candle shakes off the rest.
    if (!nightCups.includes(cup)) {
      sfx.hint()
      pushReject(cup)
      return
    }
    setBranchColors((prev) => prev.map((v, i) => (i === cup ? color : v)))
    sfx.candleSeat()
  }

  function onTrayGrab() {
    sfx.pick()
  }

  /** Lifting a seated candle off the menorah: it is in the child's hand now. */
  function onCupGrab(cup: number) {
    if (phase !== 'closeup' || subPhase !== 'candles') return
    sfx.pick()
    if (cup === 8) setShamashColor(null)
    else setBranchColors((prev) => prev.map((v, i) => (i === cup ? null : v)))
  }

  function onMatchDrop(clientX: number, clientY: number) {
    if (phase !== 'closeup' || subPhase !== 'light' || shamashLit) return
    const p = toStage(clientX, clientY)
    if (!p) return
    const d = distanceSq(p, { x: SHAMASH_X, y: WICK.shamashY })
    if (d <= WICK.shamashR * WICK.shamashR) {
      setShamashLit(true)
      sfx.flameCatch()
    }
    // Dropped nowhere near the shamash: the match just goes back.
  }

  /** The lit shamash candle's flame merely has to TOUCH the next wick —
   *  no letting go. Called on every move while it is carried. The flame
   *  rides ~65 units above the pointer, so the flame position is tested
   *  first, the pointer as a fallback. */
  function onShamashTouch(clientX: number, clientY: number) {
    if (phase !== 'closeup' || subPhase !== 'light' || !shamashLit || allLit) return
    const p = toStage(clientX, clientY)
    if (!p) return
    const flame = { x: p.x, y: p.y - 65 }

    let target: number | null = null
    let best = Number.POSITIVE_INFINITY
    for (const i of nightCups) {
      if (litBranch[i]) continue
      const wick = { x: CUP_X[i], y: WICK.branchY }
      const d = Math.min(distanceSq(p, wick), distanceSq(flame, wick))
      if (d < best) {
        best = d
        target = i
      }
    }
    if (target === null || best > WICK.r * WICK.r) return // just carrying it around

    if (target !== nextWick) {
      // Right wick, wrong order: it only puffs — once, so a sweep across
      // the row does not spam.
      if (!puff || puff.cup !== target || Date.now() - puff.id > 700) {
        sfx.hint()
        pushPuff(target)
      }
      return
    }

    setLitBranch((prev) => prev.map((v, i) => (i === target ? true : v)))
    sfx.flameCatch()

    if (litCount + 1 === night) {
      setSubPhase('burning')
      sfx.nightDone()
      if (sequenceTimer.current) window.clearTimeout(sequenceTimer.current)
      sequenceTimer.current = window.setTimeout(
        () => {
          // The candles burn down, and the next night begins.
          const finished = {
            branch: branchColors,
            shamash: shamashColor,
            litBranch: EMPTY_LIT().map(() => true),
            shamashLit: true,
          }
          clearNight()
          if (night >= LAST_NIGHT) {
            setFinaleColors(finished)
            setPhase('finale')
          } else {
            setNight(night + 1)
            setSubPhase('candles')
          }
        },
        4300,
      )
    }
  }

  // ------------------------------------------------------------ hud

  function jumpNight(n: number) {
    if (phase !== 'closeup') return
    clearNight()
    setNight(n)
    setSubPhase('candles')
  }

  function restart() {
    if (phase === 'finale') {
      setFinaleColors(null)
      setSpot(null)
      setNight(1)
      setPhase('place')
    } else if (phase === 'closeup') {
      clearNight()
      setSubPhase('candles')
    }
    // While placing, the menorah is already waiting on the sideboard.
  }

  const focus = spot ? SPOT_BY_ID[spot].focus : { x: 600, y: 380 }

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#0c1a2b]">
      <div
        ref={stageRef}
        className="absolute left-1/2 top-1/2 overflow-hidden rounded-[28px] shadow-[0_30px_80px_rgba(0,0,0,.55)]"
        style={{ width: STAGE.w, height: STAGE.h, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {/* ---------------- the room (placement / zoom / finale) ---------------- */}
        {(phase === 'place' || phase === 'zoom' || phase === 'finale') && (
          <div
            className="absolute inset-0"
            style={{
              transformOrigin: `${(focus.x / STAGE.w) * 100}% ${(focus.y / STAGE.h) * 100}%`,
              transform: `scale(${phase === 'zoom' ? 2.35 : 1})`,
              transition: 'transform 900ms cubic-bezier(.45,0,.2,1)',
            }}
          >
            <RoomScene
              spot={phase === 'place' ? null : spot}
              dragging={carrying && phase === 'place'}
              finale={phase === 'finale'}
              finaleCandles={phase === 'finale' ? (finaleColors ?? undefined) : undefined}
            />
          </div>
        )}

        {/* the menorah waits on the sideboard while we look for a place */}
        {phase === 'place' && (
          <MenorahItem
            x={MENORAH_START.x}
            y={MENORAH_START.y}
            scale={scale}
            onPickup={() => {
              sfx.pick()
              setCarrying(true)
            }}
            onDrop={handleMenorahDrop}
          />
        )}

        {/* ---------------- the close-up ritual ---------------- */}
        {phase === 'closeup' && (
          <CloseupScene
            spot={spot ?? 'windowA'}
            subPhase={subPhase}
            branchColors={branchColors}
            shamashColor={shamashColor}
            litBranch={litBranch}
            shamashLit={shamashLit}
            reject={reject}
            puff={puff}
            nextWick={nextWick}
            stageRef={stageRef}
            onTrayGrab={onTrayGrab}
            onCupGrab={onCupGrab}
            onCandleDrop={onCandleDrop}
            onMatchPickup={() => sfx.matchStrike()}
            onMatchDrop={onMatchDrop}
            onShamashGrab={() => sfx.pick()}
            onShamashTouch={onShamashTouch}
          />
        )}

        {/* ---------------- the eight nights ---------------- */}
        {phase === 'closeup' && (
          <div className="absolute left-4 top-4 z-30 flex gap-1.5">
            {Array.from({ length: LAST_NIGHT }, (_, i) => {
              const n = i + 1
              const done = n < night
              const current = n === night
              return (
                <button
                  key={n}
                  aria-label={`Night ${n}`}
                  onClick={() => jumpNight(n)}
                  className={`grid h-10 w-7 place-items-center rounded-lg bg-white/85 shadow-md transition active:scale-95 ${
                    current ? 'ring-4 ring-amber-300' : ''
                  } ${done || current ? '' : 'opacity-40'}`}
                >
                  <svg viewBox="0 0 14 28" className="h-8 w-[14px]">
                    <rect x="5" y="9" width="4" height="17" rx="1.8" fill={done ? '#f5c542' : current ? '#fff' : '#d5cec2'} />
                    <rect x="5" y="22" width="4" height="4" rx="1.8" fill="rgba(0,0,0,.15)" />
                    {done && <path d="M7,2.5 C9.4,5.6 8.6,7.6 7,9 C5.4,7.6 4.6,5.6 7,2.5" fill="#ff9d2e" />}
                  </svg>
                </button>
              )
            })}
          </div>
        )}

        {/* ---------------- buttons ---------------- */}
        <div className="absolute right-4 top-4 z-30 flex gap-2">
          <button
            onClick={() => {
              const next = !isMuted
              setIsMuted(next)
              setMuted(next)
            }}
            className="grid h-11 w-11 place-items-center rounded-full bg-white/85 text-xl shadow-md transition active:scale-95"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>
          <button
            onClick={restart}
            className={`grid h-11 w-11 place-items-center rounded-full bg-white/85 text-xl shadow-md transition active:scale-95 ${
              phase === 'finale' ? 'win-pulse' : ''
            }`}
            aria-label="Start again"
          >
            ↺
          </button>
        </div>

        {/* ---------------- drop feedback ---------------- */}
        {burst && (
          <div
            key={`burst-${burst.id}`}
            className="pointer-events-none absolute z-40 grid place-items-center"
            style={{ left: burst.x - 44, top: burst.y - 44, width: 88, height: 88, animation: 'burst 900ms ease-out forwards' }}
          >
            {burst.kind === 'good' ? (
              <div className="grid h-20 w-20 place-items-center rounded-full bg-emerald-500 text-5xl font-black text-white shadow-[0_10px_30px_rgba(16,185,129,.6)] ring-4 ring-emerald-200">
                ✓
              </div>
            ) : (
              <div className="grid h-20 w-20 place-items-center rounded-full bg-amber-400 text-5xl font-black text-white shadow-[0_10px_30px_rgba(245,158,11,.6)] ring-4 ring-amber-200">
                ☝️
              </div>
            )}
          </div>
        )}

        {/* the warm blink that covers each scene change */}
        {(phase === 'closeup' || phase === 'finale') && (
          <div key={`blink-${phase}`} className="hk-blink pointer-events-none absolute inset-0 z-40 bg-[#ffe9b8]" />
        )}
      </div>
    </div>
  )
}

/** The menorah you carry around the room: the same drag pattern as YardItem. */
function MenorahItem({
  x,
  y,
  scale,
  onPickup,
  onDrop,
}: {
  x: number
  y: number
  scale: number
  onPickup: () => void
  onDrop: (clientX: number, clientY: number) => void
}) {
  const start = useRef<{ cx: number; cy: number } | null>(null)
  const [delta, setDelta] = useState({ dx: 0, dy: 0 })
  const [dragging, setDragging] = useState(false)

  function handleDown(e: React.PointerEvent<HTMLDivElement>) {
    if (start.current) return
    e.preventDefault()
    start.current = { cx: e.clientX, cy: e.clientY }
    setDragging(true)
    setDelta({ dx: 0, dy: 0 })

    const move = (ev: PointerEvent) => {
      const origin = start.current
      if (!origin) return
      setDelta({ dx: ev.clientX - origin.cx, dy: ev.clientY - origin.cy })
    }
    const finish = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', finish)
      window.removeEventListener('pointercancel', cancel)
      start.current = null
      setDragging(false)
      setDelta({ dx: 0, dy: 0 })
      onDrop(ev.clientX, ev.clientY)
    }
    const cancel = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', finish)
      window.removeEventListener('pointercancel', cancel)
      start.current = null
      setDragging(false)
      setDelta({ dx: 0, dy: 0 })
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', finish)
    window.addEventListener('pointercancel', cancel)
    onPickup()
  }

  return (
    <div
      data-item="menorah"
      aria-label="Menorah"
      onPointerDown={handleDown}
      className={`absolute touch-none select-none ${dragging ? 'z-50 cursor-grabbing' : 'z-10 cursor-grab'}`}
      style={{
        left: x - 60,
        top: y - 88,
        width: 120,
        height: 96,
        transform: `translate(${delta.dx / scale}px, ${delta.dy / scale}px) scale(${dragging ? 1.08 : 1})`,
        transformOrigin: 'center bottom',
        transition: dragging ? 'none' : 'transform 160ms ease-out',
        filter: dragging ? 'drop-shadow(0 18px 16px rgba(0,0,0,.35))' : 'none',
      }}
    >
      <svg viewBox="0 0 120 96" width="100%" height="100%" style={{ overflow: 'visible' }}>
        <MenorahArt
          cx={60}
          baseY={92}
          s={0.19}
          branch={EMPTY_BRANCH()}
          shamash={null}
          litBranch={EMPTY_LIT()}
          shamashLit={false}
        />
      </svg>
    </div>
  )
}
