import { useLayoutEffect, useRef, useState } from 'react'
import { SukkahScene } from '../components/SukkahScene'
import { ROOF_SECTIONS, STAGE, WALL_SLOTS } from '../game/layout'

/** The empty game scene, scaled to whatever width its container has. */
export function ScenePreview({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.3)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const fit = () => setScale(el.clientWidth / STAGE.w)
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${STAGE.w} / ${STAGE.h}` }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: STAGE.w, height: STAGE.h, transform: `scale(${scale})` }}
      >
        <SukkahScene walls={WALL_SLOTS.map(() => null)} roof={ROOF_SECTIONS.map(() => null)} won={false} />
      </div>
    </div>
  )
}
