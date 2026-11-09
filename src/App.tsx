import { useEffect, useRef, useState } from 'react'
import { SukkahScene } from './components/SukkahScene'
import { YardItem } from './components/YardItem'
import { ITEMS, type Item } from './game/items'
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

type BurstKind = 'good' | 'bad' | 'hint'

interface Burst {
  x: number
  y: number
  kind: BurstKind
  id: number
}

export default function App() {
  const [scale, setScale] = useState(1)
  const [walls, setWalls] = useState<(string | null)[]>(() => WALL_SLOTS.map(() => null))
  const [roof, setRoof] = useState<(string | null)[]>(() => ROOF_SECTIONS.map(() => null))
  const [burst, setBurst] = useState<Burst | null>(null)
  const [porchFlash, setPorchFlash] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  const stageRef = useRef<HTMLDivElement>(null)
  const burstTimer = useRef<number | null>(null)
  const porchTimer = useRef<number | null>(null)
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
  }, [won])

  function flash(x: number, y: number, kind: BurstKind) {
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
      sfx.wrong()
      flash(x, y, 'bad')
      return
    }

    // Valid schach, but in the balcony's shade. Location rule, not object rule.
    if (underBalcony && item.role === 'schach') {
      sfx.wrong()
      flash(x, y, 'bad')
      if (porchTimer.current) window.clearTimeout(porchTimer.current)
      setPorchFlash(true)
      porchTimer.current = window.setTimeout(() => setPorchFlash(false), 1100)
      return
    }

    if (item.role === 'wall') {
      // A wall dropped on the open ceiling is the right object in the wrong
      // place. Only the middle of the roof counts here, so a wall dropped on
      // the tall side walls (they reach higher in screen space) still works.
      const onRoofPlane = y < FAR.top && x > FAR.left && x < FAR.right
      if (onRoofPlane) {
        sfx.hint()
        flash(x, y, 'hint')
        return
      }

      const index = nearestFreeIndex(WALL_SLOTS, walls, x, y)
      if (index === -1) {
        sfx.hint()
        return
      }
      setWalls((prev) => prev.map((v, i) => (i === index ? item.id : v)))
      sfx.correct()
      flash(x, y, 'good')
      return
    }

    // Schach has to go up on the roof. Dropping it down on the walls gets the
    // amber hint, not a green check.
    if (!inRect(ROOF_BAND, x, y)) {
      sfx.hint()
      flash(x, y, 'hint')
      return
    }

    const index = nearestFreeIndex(ROOF_SECTIONS, roof, x, y)
    if (index === -1) {
      sfx.hint()
      return
    }
    setRoof((prev) => prev.map((v, i) => (i === index ? item.id : v)))
    sfx.correct()
    flash(x, y, 'good')
  }

  function reset() {
    setWalls(WALL_SLOTS.map(() => null))
    setRoof(ROOF_SECTIONS.map(() => null))
    setBurst(null)
    setPorchFlash(false)
    winSoundPlayed.current = false
  }

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#0c1a2b]">
      <div
        ref={stageRef}
        className="absolute left-1/2 top-1/2 overflow-hidden rounded-[28px] shadow-[0_30px_80px_rgba(0,0,0,.55)]"
        style={{ width: STAGE.w, height: STAGE.h, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        <SukkahScene walls={walls} roof={roof} won={won} porchFlash={porchFlash} />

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
            className={`grid h-11 w-11 place-items-center rounded-full bg-white/85 text-xl shadow-md transition active:scale-95 ${
              won ? 'win-pulse' : ''
            }`}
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

        {/* The finished sukkah is the whole reward: night falls, the house
            windows warm up and stars appear through the schach. No card, no
            words. The reset button pulses once the sukkah is complete. */}
      </div>
    </div>
  )
}
