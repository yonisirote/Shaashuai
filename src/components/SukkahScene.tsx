import { ITEM_BY_ID } from '../game/items'
import {
  BALCONY,
  BALCONY_SHADOW,
  GROUND_Y,
  HOUSE,
  ROOF_SLOTS,
  STAGE,
  SUKKAH,
  WALL_SLOTS,
  type Slot,
} from '../game/layout'

interface Props {
  walls: (string | null)[]
  roof: (string | null)[]
  won: boolean
}

/** Material colours so a filled panel reads as wood / stone / canvas at a glance. */
const WALL_TINT: Record<string, string> = {
  'wood-panels': 'linear-gradient(#d9a25e, #b87a3c)',
  stone: 'linear-gradient(#c9d0d8, #a5adb8)',
  canvas: 'linear-gradient(#f0dfba, #dcc79b)',
}

const STARS = [
  { x: 120, y: 90 },
  { x: 300, y: 55 },
  { x: 520, y: 110 },
  { x: 700, y: 60 },
  { x: 980, y: 70 },
  { x: 1120, y: 130 },
  { x: 400, y: 190 },
  { x: 250, y: 150 },
  { x: 640, y: 230 },
  { x: 60, y: 230 },
]

const STARS_THROUGH_SCHACH = [
  { x: 270, y: 305 },
  { x: 360, y: 320 },
  { x: 470, y: 300 },
  { x: 560, y: 315 },
]

function SlotFrame({ slot, filled }: { slot: Slot; filled: boolean }) {
  if (filled) return null
  return (
    <div
      className="absolute rounded-md"
      style={{
        left: slot.x + 2,
        top: slot.y + 2,
        width: slot.w - 4,
        height: slot.h - 4,
        border: '4px dashed rgba(70,105,140,.5)',
        background: 'rgba(255,255,255,.42)',
        boxShadow: 'inset 0 0 14px rgba(255,255,255,.6)',
        animation: 'slot-pulse 2.4s ease-in-out infinite',
      }}
    />
  )
}

function Badge({ slot }: { slot: Slot }) {
  return (
    <div
      className="absolute grid place-items-center rounded-full bg-emerald-500 text-white shadow"
      style={{ left: slot.x + slot.w - 13, top: slot.y + 4, width: 18, height: 18, fontSize: 11, fontWeight: 800 }}
    >
      ✓
    </div>
  )
}

export function SukkahScene({ walls, roof, won }: Props) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ width: STAGE.w, height: STAGE.h }}>
      {/* ---------- sky + sun + clouds ---------- */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(#8fd4f2 0%, #bfe8fb 45%, #e8f7ff 78%)' }}
      />
      <div
        className="absolute rounded-full"
        style={{
          left: 70,
          top: 118,
          width: 96,
          height: 96,
          background: 'radial-gradient(circle at 40% 40%, #fff6b0, #ffd75e 62%, rgba(255,215,94,0) 72%)',
        }}
      />
      {[
        { x: 320, y: 60, w: 150 },
        { x: 590, y: 34, w: 110 },
      ].map((c) => (
        <div key={c.x} className="absolute" style={{ left: c.x, top: c.y }}>
          <div className="absolute rounded-full bg-white/85" style={{ width: c.w, height: 42 }} />
          <div className="absolute rounded-full bg-white/85" style={{ left: 26, top: -18, width: c.w * 0.6, height: 46 }} />
        </div>
      ))}

      {/* ---------- grass ---------- */}
      <div
        className="absolute"
        style={{
          left: 0,
          top: GROUND_Y,
          width: STAGE.w,
          height: STAGE.h - GROUND_Y,
          background: 'linear-gradient(#6fbf57, #4f9c3f)',
        }}
      />
      <div
        className="absolute"
        style={{
          left: 0,
          top: GROUND_Y,
          width: STAGE.w,
          height: 10,
          background: 'linear-gradient(rgba(255,255,255,.28), rgba(255,255,255,0))',
        }}
      />

      {/* ---------- house ---------- */}
      <div
        className="absolute"
        style={{
          left: HOUSE.x,
          top: HOUSE.y,
          width: HOUSE.w,
          height: HOUSE.h,
          background: 'linear-gradient(#f6e8cd, #e9d5b1)',
          boxShadow: 'inset 6px 0 14px rgba(0,0,0,.08)',
        }}
      />
      <div
        className="absolute"
        style={{
          left: HOUSE.x - 24,
          top: HOUSE.y - 62,
          width: HOUSE.w + 48,
          height: 64,
          background: 'linear-gradient(#d97a5a, #b75f43)',
          clipPath: 'polygon(0% 100%, 50% 0%, 100% 100%)',
        }}
      />
      {/* window */}
      <div
        className="absolute rounded-md border-4 border-[#c9ae86]"
        style={{
          left: HOUSE.x + 46,
          top: HOUSE.y + 66,
          width: 96,
          height: 84,
          background: 'linear-gradient(160deg, #bfe8f8, #8fc9e4)',
        }}
      >
        <div className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 bg-[#c9ae86]" />
        <div className="absolute top-1/2 left-0 h-1 w-full -translate-y-1/2 bg-[#c9ae86]" />
      </div>
      {/* door */}
      <div
        className="absolute rounded-t-lg"
        style={{
          left: HOUSE.x + 200,
          top: HOUSE.y + 210,
          width: 76,
          height: HOUSE.h - 210,
          background: 'linear-gradient(#a9713c, #8a5a2e)',
        }}
      >
        <div className="absolute right-3 top-1/2 h-2 w-2 rounded-full bg-yellow-200" />
      </div>

      {/* ---------- balcony ---------- */}
      <div
        className="absolute"
        style={{
          left: BALCONY.x,
          top: BALCONY.y,
          width: BALCONY.w,
          height: BALCONY.h,
          background: 'linear-gradient(#efe0c4, #d6c19c)',
          borderTop: '3px solid #bfa87f',
          borderRadius: 3,
        }}
      />
      {Array.from({ length: 9 }, (_, i) => (
        <div
          key={i}
          className="absolute bg-[#c9b189]"
          style={{ left: BALCONY.x + 12 + i * 26, top: BALCONY.y - 38, width: 5, height: 38 }}
        />
      ))}
      <div
        className="absolute rounded-sm bg-[#b89f76]"
        style={{ left: BALCONY.x + 6, top: BALCONY.y - 44, width: BALCONY.w - 12, height: 8 }}
      />

      {/* the shadow under the balcony — this is the no-schach zone */}
      <div
        className="absolute"
        style={{
          left: BALCONY_SHADOW.x,
          top: BALCONY_SHADOW.y,
          width: BALCONY_SHADOW.w,
          height: BALCONY_SHADOW.h,
          background:
            'linear-gradient(rgba(18,32,58,.30) 0%, rgba(18,32,58,.14) 55%, rgba(18,32,58,.04) 100%)',
          clipPath: 'polygon(0 0, 100% 0, 92% 100%, 8% 100%)',
        }}
      >
        <div className="absolute left-1/2 top-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/55 px-2 py-0.5 text-[10px] font-bold tracking-wide text-slate-700">
          under the balcony
        </div>
      </div>

      {/* ---------- sukkah ---------- */}
      {/* rug inside */}
      <div
        className="absolute rounded-sm"
        style={{
          left: SUKKAH.left + 16,
          top: GROUND_Y - 26,
          width: SUKKAH.right - SUKKAH.left - 32,
          height: 26,
          background: 'linear-gradient(#e2d0a8, #cdb98d)',
        }}
      />

      {/* schach slots */}
      {ROOF_SLOTS.map((slot, i) => {
        const id = roof[i]
        const item = id ? ITEM_BY_ID[id] : null
        return (
          <div key={slot.id}>
            <SlotFrame slot={slot} filled={!!item} />
            {item && (
              <div
                className="absolute grid place-items-center overflow-hidden rounded-[3px]"
                style={{
                  left: slot.x,
                  top: slot.y,
                  width: slot.w,
                  height: slot.h,
                  background: 'linear-gradient(#8fb45f, #6f9647)',
                  boxShadow: 'inset 0 -4px 8px rgba(0,0,0,.18)',
                  fontSize: 22,
                }}
              >
                <span style={{ opacity: 0.95 }}>{item.emoji}</span>
              </div>
            )}
            {item && <Badge slot={slot} />}
          </div>
        )
      })}

      {/* roof beams */}
      <div
        className="absolute rounded-sm"
        style={{ left: SUKKAH.left - 6, top: SUKKAH.roofTop - 10, width: SUKKAH.right - SUKKAH.left + 12, height: 10, background: '#b57a41' }}
      />
      <div
        className="absolute rounded-sm"
        style={{ left: SUKKAH.left - 6, top: SUKKAH.roofTop + 44, width: SUKKAH.right - SUKKAH.left + 12, height: 9, background: '#a56b36' }}
      />

      {/* wall slots */}
      {WALL_SLOTS.map((slot, i) => {
        const id = walls[i]
        const item = id ? ITEM_BY_ID[id] : null
        return (
          <div key={slot.id}>
            <SlotFrame slot={slot} filled={!!item} />
            {item && (
              <div
                className="absolute overflow-hidden"
                style={{
                  left: slot.x,
                  top: slot.y,
                  width: slot.w,
                  height: slot.h,
                  background: WALL_TINT[item.id] ?? 'linear-gradient(#e6e6e6, #c9c9c9)',
                  boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.12), inset 0 -10px 18px rgba(0,0,0,.14)',
                }}
              >
                <div className="absolute inset-0 grid place-items-center" style={{ fontSize: 30, opacity: 0.75 }}>
                  {item.emoji}
                </div>
              </div>
            )}
            {item && <Badge slot={slot} />}
          </div>
        )
      })}

      {/* corner posts (drawn last so the frame reads as one structure) */}
      {[SUKKAH.left, 360, 480, SUKKAH.right].map((x) => (
        <div
          key={x}
          className="absolute rounded-sm"
          style={{
            left: x - 5,
            top: SUKKAH.roofTop - 10,
            width: 10,
            height: GROUND_Y - SUKKAH.roofTop + 10,
            background: 'linear-gradient(90deg, #c08a4c, #9c6a35)',
          }}
        />
      ))}

      {/* ---------- night, when the sukkah is finished ---------- */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: won ? 1 : 0, background: 'linear-gradient(rgba(10,22,52,.62), rgba(16,32,68,.42))' }}
      />
      {STARS.map((s, i) => (
        <div
          key={i}
          className="pointer-events-none absolute text-white transition-opacity duration-1000"
          style={{ left: s.x, top: s.y, fontSize: 16, opacity: won ? 0.95 : 0, animation: won ? `twinkle ${2 + (i % 3) * 0.6}s ease-in-out infinite` : undefined }}
        >
          ✦
        </div>
      ))}
      {STARS_THROUGH_SCHACH.map((s, i) => (
        <div
          key={`r${i}`}
          className="pointer-events-none absolute text-yellow-100 transition-opacity duration-1000"
          style={{ left: s.x, top: s.y, fontSize: 13, opacity: won ? 0.95 : 0, animation: won ? 'twinkle 2.2s ease-in-out infinite' : undefined }}
        >
          ✦
        </div>
      ))}
      {/* warm glow escaping from inside the sukkah */}
      <div
        className="pointer-events-none absolute transition-opacity duration-1000"
        style={{
          left: SUKKAH.left - 70,
          top: SUKKAH.roofTop - 40,
          width: SUKKAH.right - SUKKAH.left + 140,
          height: 140,
          opacity: won ? 0.75 : 0,
          background: 'radial-gradient(ellipse at center, rgba(255,214,120,.85), rgba(255,214,120,0) 70%)',
        }}
      />
    </div>
  )
}
