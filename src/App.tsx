import { useEffect, useRef, useState } from 'react'
import { SukkahScene } from './components/SukkahScene'
import { YardItem } from './components/YardItem'
import { ITEMS, SCENE_COPY, type Item } from './game/items'
import {
  BALCONY_SHADOW,
  FAR,
  ROOF_BAND,
  ROOF_SECTIONS,
  SCATTER,
  STAGE,
  SUKKAH_AREA,
  WALL_SLOTS,
  distanceSq,
  inRect,
  polyCenter,
  type Poly,
} from './game/layout'
import { setMuted, sfx } from './lib/sound'

type FeedbackKind = 'good' | 'bad' | 'hint'

interface Feedback {
  kind: FeedbackKind
  label: string
  text: string
  id: number
}

interface Burst {
  x: number
  y: number
  kind: 'good' | 'bad' | 'hint'
  id: number
}

export default function App() {
  const [scale, setScale] = useState(1)
  const [walls, setWalls] = useState<(string | null)[]>(() => WALL_SLOTS.map(() => null))
  const [roof, setRoof] = useState<(string | null)[]>(() => ROOF_SECTIONS.map(() => null))
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [burst, setBurst] = useState<Burst | null>(null)
  const [isMuted, setIsMuted] = useState(false)
  const [showWin, setShowWin] = useState(false)

  const stageRef = useRef<HTMLDivElement>(null)
  const feedbackTimer = useRef<number | null>(null)
  const burstTimer = useRef<number | null>(null)
  const winSoundPlayed = useRef(false)

  const placedIds = new Set([...walls, ...roof].filter((id): id is string => id !== null))
  const wallCount = walls.filter(Boolean).length
  const roofCount = roof.filter(Boolean).length
  const won = wallCount === WALL_SLOTS.length && roofCount === ROOF_SECTIONS.length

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

  useEffect(() => {
    if (!won) return
    if (!winSoundPlayed.current) {
      winSoundPlayed.current = true
      sfx.win()
    }
    // The final praise banner would sit under the celebration card, so clear it.
    setFeedback(null)
    const t = window.setTimeout(() => setShowWin(true), 900)
    return () => window.clearTimeout(t)
  }, [won])

  function say(kind: FeedbackKind, label: string, text: string) {
    if (feedbackTimer.current) window.clearTimeout(feedbackTimer.current)
    setFeedback({ kind, label, text, id: Date.now() })
    feedbackTimer.current = window.setTimeout(() => setFeedback(null), 4200)
  }

  function flash(x: number, y: number, kind: 'good' | 'bad' | 'hint') {
    if (burstTimer.current) window.clearTimeout(burstTimer.current)
    setBurst({ x, y, kind, id: Date.now() })
    burstTimer.current = window.setTimeout(() => setBurst(null), 950)
  }

  function nearestFreeIndex(slots: { polygon: Poly }[], filled: (string | null)[], x: number, y: number) {
    let best = -1
    let bestDist = Number.POSITIVE_INFINITY
    slots.forEach((slot, i) => {
      if (filled[i]) return
      const d = distanceSq(polyCenter(slot.polygon), { x, y })
      if (d < bestDist) {
        bestDist = d
        best = i
      }
    })
    return best
  }

  function handleDrop(item: Item, clientX: number, clientY: number) {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect || won) return

    const s = rect.width / STAGE.w
    const x = (clientX - rect.left) / s
    const y = (clientY - rect.top) / s

    const overSukkah = inRect(SUKKAH_AREA, x, y) || inRect(ROOF_BAND, x, y)
    const underBalcony = inRect(BALCONY_SHADOW, x, y)

    // Anywhere that is not useful: quietly put the object back. No punishment
    // for a kid who just dropped something in the grass.
    if (!overSukkah && !(underBalcony && item.role === 'schach')) return

    // Wrong object for the job comes first: that lesson is true wherever it lands.
    if (!item.valid) {
      say('bad', item.label, item.why)
      sfx.wrong()
      flash(x, y, 'bad')
      return
    }

    // Valid schach, but in the balcony's shade. Location rule, not object rule.
    if (underBalcony) {
      say('bad', 'Under the balcony', SCENE_COPY.balcony)
      sfx.wrong()
      flash(x, y, 'bad')
      return
    }

    if (item.role === 'wall') {
      // A wall dropped on the open ceiling is the right object in the wrong
      // place. Only the middle of the roof counts here, so a wall dropped on
      // the tall side walls (they reach higher in screen space) still works.
      const onRoofPlane = y < FAR.top && x > FAR.left && x < FAR.right
      if (onRoofPlane) {
        say('hint', item.label, SCENE_COPY.wallOnRoof)
        sfx.hint()
        flash(x, y, 'hint')
        return
      }

      const index = nearestFreeIndex(WALL_SLOTS, walls, x, y)
      if (index === -1) {
        say('hint', 'Walls are full', SCENE_COPY.allFull)
        sfx.hint()
        return
      }
      setWalls((prev) => prev.map((v, i) => (i === index ? item.id : v)))
      say('good', item.label, item.praise)
      sfx.correct()
      flash(x, y, 'good')
      return
    }

    // Schach has to go up on the roof. Dropping it down on the walls gets the
    // amber hint, not a green check.
    if (!inRect(ROOF_BAND, x, y)) {
      say('hint', item.label, SCENE_COPY.schachOnWalls)
      sfx.hint()
      flash(x, y, 'hint')
      return
    }

    const index = nearestFreeIndex(ROOF_SECTIONS, roof, x, y)
    if (index === -1) {
      say('hint', 'Roof is full', SCENE_COPY.allFull)
      sfx.hint()
      return
    }
    setRoof((prev) => prev.map((v, i) => (i === index ? item.id : v)))
    say('good', item.label, item.praise)
    sfx.correct()
    flash(x, y, 'good')
  }

  function reset() {
    setWalls(WALL_SLOTS.map(() => null))
    setRoof(ROOF_SECTIONS.map(() => null))
    setFeedback(null)
    setBurst(null)
    setShowWin(false)
    winSoundPlayed.current = false
  }

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#0c1a2b]">
      <div
        ref={stageRef}
        className="absolute left-1/2 top-1/2 overflow-hidden rounded-[28px] shadow-[0_30px_80px_rgba(0,0,0,.55)]"
        style={{ width: STAGE.w, height: STAGE.h, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        <SukkahScene walls={walls} roof={roof} won={won} />

        {/* yard objects */}
        {ITEMS.map((item, i) => (
          <YardItem
            key={item.id}
            item={item}
            x={SCATTER[i].x}
            y={SCATTER[i].y}
            rotate={SCATTER[i].rot}
            scale={scale}
            placed={placedIds.has(item.id)}
            onPickup={sfx.pick}
            onDrop={handleDrop}
          />
        ))}

        {/* ---------- HUD ---------- */}
        <div className="pointer-events-none absolute left-5 top-4 z-30 flex flex-col gap-1.5">
          <div
            className="text-[26px] font-extrabold leading-none text-white"
            style={{ textShadow: '0 2px 0 rgba(0,0,0,.35), 0 0 18px rgba(0,0,0,.25)' }}
          >
            Build a Sukkah
          </div>
          <div className="flex gap-2">
            <Pill done={wallCount === WALL_SLOTS.length} label={`Walls ${wallCount}/${WALL_SLOTS.length}`} />
            <Pill done={roofCount === ROOF_SECTIONS.length} label={`Schach ${roofCount}/${ROOF_SECTIONS.length}`} />
          </div>
          {wallCount + roofCount === 0 && (
            <div className="w-fit rounded-full bg-black/40 px-3 py-1 text-[15px] font-bold text-white">
              Drag things into your sukkah 👇
            </div>
          )}
        </div>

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
            onClick={reset}
            className="grid h-11 w-11 place-items-center rounded-full bg-white/85 text-xl shadow-md transition active:scale-95"
            aria-label="Start again"
          >
            ↺
          </button>
        </div>

        {/* ---------- drop feedback ---------- */}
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
            ) : burst.kind === 'bad' ? (
              <div className="grid h-20 w-20 place-items-center rounded-full bg-rose-500 text-5xl font-black text-white shadow-[0_10px_30px_rgba(244,63,94,.6)] ring-4 ring-rose-200">
                ✕
              </div>
            ) : (
              <div className="grid h-20 w-20 place-items-center rounded-full bg-amber-400 text-5xl font-black text-white shadow-[0_10px_30px_rgba(245,158,11,.6)] ring-4 ring-amber-200">
                ☝️
              </div>
            )}
          </div>
        )}

        {feedback && (
          <div
            key={`fb-${feedback.id}`}
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute left-1/2 top-4 z-30 w-[580px]"
            style={{ transform: 'translateX(-50%)' }}
          >
            <div
              className="flex items-center gap-3 rounded-2xl px-4 py-2.5 shadow-xl"
              style={{
                animation: 'banner-in 260ms ease-out',
                background:
                  feedback.kind === 'good'
                    ? 'rgba(236,253,245,.97)'
                    : feedback.kind === 'bad'
                      ? 'rgba(255,241,242,.97)'
                      : 'rgba(254,252,232,.97)',
                borderLeft: `8px solid ${feedback.kind === 'good' ? '#10b981' : feedback.kind === 'bad' ? '#f43f5e' : '#f59e0b'}`,
              }}
            >
              <div className="text-3xl leading-none">
                {feedback.kind === 'good' ? '✅' : feedback.kind === 'bad' ? '❌' : '☝️'}
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-extrabold uppercase tracking-wide text-slate-500">{feedback.label}</div>
                <div className="text-[17px] font-semibold leading-snug text-slate-800">{feedback.text}</div>
              </div>
            </div>
          </div>
        )}

        {/* ---------- celebration ----------
            A compact card instead of a full-screen dialog: the finished sukkah
            (and the stars through the schach) is the reward, so nothing should
            cover it. */}
        {showWin && (
          <div className="absolute left-1/2 top-3 z-40 w-[620px] -translate-x-1/2">
            <div
              className="flex items-center gap-4 rounded-2xl bg-white/95 px-5 py-3 shadow-2xl ring-1 ring-black/5"
              style={{ animation: 'banner-in 320ms ease-out' }}
            >
              <div className="text-4xl leading-none">🎉</div>
              <div className="min-w-0 flex-1">
                <h2 className="text-[21px] font-extrabold leading-tight text-slate-800">{SCENE_COPY.winTitle}</h2>
                <p className="text-[14px] font-semibold leading-snug text-slate-500">{SCENE_COPY.winText}</p>
              </div>
              <button
                onClick={reset}
                className="shrink-0 rounded-full bg-emerald-500 px-5 py-2.5 text-[15px] font-extrabold text-white shadow-lg transition hover:bg-emerald-600 active:scale-95"
              >
                Build it again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Pill({ label, done }: { label: string; done: boolean }) {
  return (
    <div
      className={`rounded-full px-3 py-1 text-[13px] font-extrabold shadow-sm ${
        done ? 'bg-emerald-500 text-white' : 'bg-white/85 text-slate-700'
      }`}
    >
      {done ? '✓ ' : ''}
      {label}
    </div>
  )
}
