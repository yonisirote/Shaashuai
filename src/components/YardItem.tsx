import { useRef, useState } from 'react'
import type { Item } from '../game/items'
import { ITEM_SIZE } from '../game/layout'

interface Props {
  item: Item
  x: number
  y: number
  /** Stage scale, needed so the drag follows the cursor 1:1 on any screen. */
  scale: number
  placed: boolean
  onPickup: () => void
  /** Called with viewport coords; App converts them into stage coords. */
  onDrop: (item: Item, clientX: number, clientY: number) => void
}

/**
 * A yard object you can drag around.
 *
 * Uses pointer events with window-level listeners rather than HTML5 drag-and-drop,
 * because HTML5 DnD does not work on touch screens at all — and a tablet is a
 * primary target here.
 */
export function YardItem({ item, x, y, scale, placed, onPickup, onDrop }: Props) {
  const start = useRef<{ cx: number; cy: number } | null>(null)
  const [delta, setDelta] = useState({ dx: 0, dy: 0 })
  const [dragging, setDragging] = useState(false)

  function handleDown(e: React.PointerEvent<HTMLDivElement>) {
    if (placed || start.current) return
    e.preventDefault()
    start.current = { cx: e.clientX, cy: e.clientY }
    setDragging(true)
    setDelta({ dx: 0, dy: 0 })
    onPickup()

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
      onDrop(item, ev.clientX, ev.clientY)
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
  }

  if (placed) return null

  return (
    <div
      data-item={item.id}
      onPointerDown={handleDown}
      className={`absolute flex touch-none select-none flex-col items-center justify-start rounded-2xl ${
        dragging ? 'z-50 cursor-grabbing' : 'z-10 cursor-grab'
      }`}
      style={{
        left: x,
        top: y,
        width: ITEM_SIZE.w,
        height: ITEM_SIZE.h,
        // Pointer deltas are in screen px; divide by scale to move in stage px.
        transform: `translate(${delta.dx / scale}px, ${delta.dy / scale}px) scale(${dragging ? 1.12 : 1})`,
        transition: dragging ? 'none' : 'transform 160ms ease-out',
        filter: dragging ? 'drop-shadow(0 14px 14px rgba(0,0,0,.28))' : 'drop-shadow(0 3px 3px rgba(0,0,0,.16))',
        background: dragging ? 'rgba(255,255,255,.9)' : 'transparent',
      }}
    >
      <div
        className="grid place-items-center rounded-full bg-white/85 shadow-inner ring-2 ring-white/70"
        style={{ width: 54, height: 54, fontSize: 30, lineHeight: 1 }}
      >
        <span>{item.emoji}</span>
      </div>
      <div className="mt-1 max-w-full truncate rounded-full bg-black/45 px-2 text-center text-[11px] font-semibold text-white">
        {item.label}
      </div>
    </div>
  )
}
