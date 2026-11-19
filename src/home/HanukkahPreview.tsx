import { useLayoutEffect, useRef, useState } from 'react'
import { RoomScene } from '../hanukkah/RoomScene'
import { STAGE } from '../game/layout'

/** The Hanukkah room, with the menorah waiting on the sideboard. */
export function HanukkahPreview({ className = '' }: { className?: string }) {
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
        <RoomScene spot={null} dragging={false} finale={false} staticMenorah />
      </div>
    </div>
  )
}
