import { SurfaceDefs } from '../art/patterns'
import { ITEM_BY_ID } from '../game/items'
import {
  BALCONY,
  BALCONY_SHADOW,
  FAR,
  FLOOR,
  GROUND_Y,
  HOUSE,
  NEAR,
  ROOF_SECTIONS,
  STAGE,
  WALL_SLOTS,
  toPoints,
} from '../game/layout'

interface Props {
  walls: (string | null)[]
  roof: (string | null)[]
  won: boolean
}

/** Which pattern to paint a wall with once it holds a material. */
const WALL_PATTERN: Record<string, string> = {
  'wood-panels': 'url(#wall-wood-panels)',
  stone: 'url(#wall-stone)',
  canvas: 'url(#wall-canvas)',
}

const ROOF_PATTERN: Record<string, string> = {
  palm: 'url(#roof-palm)',
  bamboo: 'url(#roof-bamboo)',
  pine: 'url(#roof-pine)',
  mat: 'url(#roof-mat)',
}

const SKY_STARS = [
  [80, 60],
  [200, 34],
  [330, 88],
  [470, 42],
  [610, 100],
  [730, 30],
  [860, 76],
  [1000, 40],
  [1130, 96],
  [150, 170],
  [430, 180],
  [680, 150],
]

const ROOF_STARS = [
  [300, 258],
  [370, 290],
  [440, 250],
  [500, 300],
  [560, 270],
  [620, 300],
  [660, 250],
  [720, 290],
]

export function SukkahScene({ walls, roof, won }: Props) {
  return (
    <svg
      viewBox={`0 0 ${STAGE.w} ${STAGE.h}`}
      width={STAGE.w}
      height={STAGE.h}
      className="absolute inset-0"
    >
      <SurfaceDefs />

      {/* ---------------- sky ---------------- */}
      <rect width={STAGE.w} height={STAGE.h} fill="url(#sky)" />
      <circle cx="120" cy="112" r="60" fill="url(#sunGlow)" />
      <g fill="rgba(255,255,255,.85)">
        <ellipse cx="330" cy="96" rx="60" ry="21" />
        <ellipse cx="366" cy="80" rx="36" ry="23" />
        <ellipse cx="640" cy="64" rx="50" ry="18" />
        <ellipse cx="668" cy="52" rx="28" ry="19" />
      </g>

      {/* ---------------- ground ---------------- */}
      <rect y={GROUND_Y} width={STAGE.w} height={STAGE.h - GROUND_Y} fill="url(#grass)" />
      <rect y={GROUND_Y} width={STAGE.w} height="8" fill="rgba(255,255,255,.22)" />
      <g stroke="#3f8232" strokeWidth="3" strokeLinecap="round" opacity=".4">
        <path d="M60,600 l4,-12 M68,600 l0,-14 M76,600 l-4,-12" />
        <path d="M1050,700 l4,-12 M1058,700 l0,-14 M1066,700 l-4,-12" />
        <path d="M870,740 l4,-12 M878,740 l0,-14 M886,740 l-4,-12" />
      </g>

      {/* ---------------- back of the yard ----------------
          Empty walls show this, not raw sky. Seeing the hedge through the
          frame is what makes it read as an open-walled sukkah instead of a
          glass box; once the walls go up it disappears. */}
      <g>
        {/* low hedge along the back fence */}
        <g>
          {Array.from({ length: 15 }, (_, i) => (
            <circle key={`h${i}`} cx={26 + i * 62} cy={505 + (i % 3) * 4} r={38 + (i % 2) * 5} fill="#4f8f49" />
          ))}
          <rect x="0" y="520" width="906" height={GROUND_Y - 520} fill="#478743" />
          {Array.from({ length: 15 }, (_, i) => (
            <circle key={`g${i}`} cx={14 + i * 62} cy={498 + (i % 3) * 4} r={19 + (i % 2) * 4} fill="#61a758" opacity=".75" />
          ))}
        </g>

        {/* two trees behind the side walls — they show through the empty frame
            and vanish as soon as the walls are up */}
        <g>
          <rect x="292" y="440" width="15" height="120" rx="5" fill="#8a6039" />
          <path d="M299,466 L272,438 M299,466 L326,440" stroke="#8a6039" strokeWidth="8" strokeLinecap="round" />
          <circle cx="299" cy="390" r="52" fill="#4c8f47" />
          <circle cx="266" cy="410" r="34" fill="#559b4d" />
          <circle cx="334" cy="408" r="32" fill="#559b4d" />
          <circle cx="299" cy="362" r="31" fill="#65ab59" />

          <rect x="684" y="462" width="13" height="98" rx="4" fill="#8a6039" />
          <circle cx="690" cy="424" r="42" fill="#4c8f47" />
          <circle cx="662" cy="440" r="28" fill="#559b4d" />
          <circle cx="718" cy="438" r="26" fill="#559b4d" />
          <circle cx="690" cy="400" r="25" fill="#65ab59" />
        </g>
      </g>

      {/* ---------------- house ---------------- */}
      <polygon points="970,190 1114,96 1240,190" fill="#c96b4e" />
      <rect x={HOUSE.x} y={HOUSE.y} width={HOUSE.w} height={HOUSE.h} fill="url(#houseWall)" />
      <rect x={HOUSE.x} y={HOUSE.y} width="7" height={HOUSE.h} fill="rgba(0,0,0,.08)" />
      <g>
        <rect x={HOUSE.x + 30} y={HOUSE.y + 78} width="92" height="80" rx="4" fill="#bfe8f8" stroke="#c9ae86" strokeWidth="7" />
        {/* a warm light in the house once evening falls */}
        <rect
          x={HOUSE.x + 33}
          y={HOUSE.y + 81}
          width="86"
          height="74"
          rx="2"
          fill="#ffd27a"
          style={{ opacity: won ? 0.85 : 0, transition: 'opacity 1s ease' }}
        />
        <path
          d={`M${HOUSE.x + 76},${HOUSE.y + 78} V${HOUSE.y + 158} M${HOUSE.x + 30},${HOUSE.y + 118} H${HOUSE.x + 122}`}
          stroke="#c9ae86"
          strokeWidth="5"
        />
      </g>
      <rect x={HOUSE.x + 100} y={HOUSE.y + 232} width="76" height={HOUSE.h - 232} rx="4" fill="#a9713c" />
      <circle cx={HOUSE.x + 162} cy={HOUSE.y + 300} r="4" fill="#f6d97a" />

      {/* ---------------- balcony ---------------- */}
      <rect x={BALCONY.x} y={BALCONY.y} width={BALCONY.w} height={BALCONY.h} rx="3" fill="#e9d8ba" stroke="#bfa87f" strokeWidth="3" />
      {Array.from({ length: Math.max(2, Math.floor((BALCONY.w - 16) / 23)) }, (_, i) => (
        <rect key={i} x={BALCONY.x + 12 + i * 23} y={BALCONY.y - 34} width="4" height="34" fill="#c9b189" />
      ))}
      <rect x={BALCONY.x + 4} y={BALCONY.y - 42} width={BALCONY.w - 8} height="9" rx="4" fill="#b89f76" />

      {/* the shaded strip under the balcony. Only a ground shadow and faint
          projection lines: a filled column over open sky read as a glass pane. */}
      {[BALCONY_SHADOW.x + 4, BALCONY_SHADOW.x + BALCONY_SHADOW.w - 4].map((x) => (
        <line
          key={x}
          x1={x}
          y1={BALCONY_SHADOW.y}
          x2={x}
          y2={GROUND_Y}
          stroke="#2c4a35"
          strokeWidth="2"
          strokeDasharray="5 9"
          opacity=".35"
        />
      ))}
      <ellipse
        cx={BALCONY_SHADOW.x + BALCONY_SHADOW.w / 2}
        cy={GROUND_Y + 2}
        rx={BALCONY_SHADOW.w * 0.44}
        ry="14"
        fill="#123018"
        opacity="0.2"
      />
      <rect
        x={BALCONY.x + 4}
        y={BALCONY.y + BALCONY.h}
        width={BALCONY.w - 8}
        height="6"
        rx="3"
        fill="rgba(0,0,0,.16)"
      />

      {/* a couple of brackets under the slab — enough structure to read as a
          real balcony without turning the shaded spot into a carport */}
      {[BALCONY.x + 70, BALCONY.x + BALCONY.w - 70].map((x) => (
        <path
          key={x}
          d={`M${x},${BALCONY.y + BALCONY.h + 2} L${x},${BALCONY.y + BALCONY.h + 30} L${x - 40},${BALCONY.y + BALCONY.h + 2} Z`}
          fill="#e3cfa9"
          stroke="#bfa87f"
          strokeWidth="2"
        />
      ))}

      {/* wooden sign hanging under the balcony */}
      <g>
        {[-60, 60].map((dx) => (
          <line
            key={dx}
            x1={BALCONY_SHADOW.x + BALCONY_SHADOW.w / 2 + dx}
            y1={BALCONY_SHADOW.y}
            x2={BALCONY_SHADOW.x + BALCONY_SHADOW.w / 2 + dx}
            y2={BALCONY_SHADOW.y + 12}
            stroke="#a98f66"
            strokeWidth="2.5"
          />
        ))}
        <rect
          x={BALCONY_SHADOW.x + BALCONY_SHADOW.w / 2 - 78}
          y={BALCONY_SHADOW.y + 12}
          width="156"
          height="22"
          rx="4"
          fill="#f0dfc0"
          stroke="#bfa87f"
          strokeWidth="2"
        />
        <text
          x={BALCONY_SHADOW.x + BALCONY_SHADOW.w / 2}
          y={BALCONY_SHADOW.y + 27}
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill="#6b5334"
        >
          under the balcony
        </text>
      </g>

      {/* ---------------- sukkah ---------------- */}
      {/* ground shadow sits on top of the backdrop so the sukkah is planted
          in the yard, not floating in front of it */}
      <ellipse cx={(NEAR.left + NEAR.right) / 2} cy={GROUND_Y + 2} rx="282" ry="20" fill="url(#contactShadow)" />
      <polygon points={toPoints(FLOOR)} fill="url(#floorShade)" />

      {/* back wall first, then the side walls that meet it */}
      {[
        { slot: WALL_SLOTS[1], index: 1 },
        { slot: WALL_SLOTS[0], index: 0 },
        { slot: WALL_SLOTS[2], index: 2 },
      ].map(({ slot, index }) => {
        const id = walls[index]
        const item = id ? ITEM_BY_ID[id] : null
        return (
          <g key={slot.id}>
            {item ? (
              <>
                <polygon points={toPoints(slot.polygon)} fill={WALL_PATTERN[item.id] ?? '#cfcfcf'} />
                <polygon points={toPoints(slot.polygon)} fill="url(#wallShade)" />
                <polygon points={toPoints(slot.polygon)} fill="none" stroke="#3a2a1d" strokeWidth="2.5" />
              </>
            ) : (
              <polygon
                className="slot-empty"
                points={toPoints(slot.polygon)}
                fill="none"
                stroke="rgba(123,90,56,.72)"
                strokeWidth="4"
                strokeDasharray="14 10"
                strokeLinecap="round"
              />
            )}
          </g>
        )
      })}

      {/* ceiling: schach sections. Empty ones show open sky, which is the point. */}
      {ROOF_SECTIONS.map((section, i) => {
        const id = roof[i]
        const item = id ? ITEM_BY_ID[id] : null
        return (
          <g key={section.id}>
            {item ? (
              <>
                <polygon points={toPoints(section.polygon)} fill={ROOF_PATTERN[item.id] ?? '#6f9647'} />
                <polygon points={toPoints(section.polygon)} fill="#0b1734" opacity=".18" />
                <polygon points={toPoints(section.polygon)} fill="none" stroke="#3a2a1d" strokeWidth="2" opacity=".5" />
              </>
            ) : (
              <polygon
                className="slot-empty"
                points={toPoints(section.polygon)}
                fill="none"
                stroke="rgba(123,90,56,.6)"
                strokeWidth="3.5"
                strokeDasharray="12 9"
                strokeLinecap="round"
              />
            )}
          </g>
        )
      })}

      {/* where the back wall meets the ceiling / floor */}
      <path d={`M${FAR.left},${FAR.top} H${FAR.right}`} stroke="rgba(0,0,0,.16)" strokeWidth="8" opacity=".5" />
      <polygon points={toPoints(FLOOR)} fill="none" stroke="rgba(58,42,29,.3)" strokeWidth="2" />

      {/* ---------------- night ---------------- */}
      <rect
        width={STAGE.w}
        height={STAGE.h}
        fill="#0b1734"
        style={{ opacity: won ? 0.44 : 0, transition: 'opacity 1s ease' }}
      />
      {/* the sun turns into a moon as the sukkah is finished */}
      <g style={{ opacity: won ? 1 : 0, transition: 'opacity 1s ease' }}>
        <circle cx="120" cy="112" r="34" fill="#fdf6d8" />
        <circle cx="107" cy="103" r="7" fill="#e6dcb2" opacity=".75" />
        <circle cx="133" cy="124" r="5" fill="#e6dcb2" opacity=".75" />
      </g>
      {SKY_STARS.map(([x, y], i) => (
        <circle
          key={`s${i}`}
          className={won ? 'star' : undefined}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 3 : 2}
          fill="#fffbe8"
          style={{ opacity: won ? 1 : 0, transition: 'opacity 1s ease', animationDelay: `${(i % 5) * 0.4}s` }}
        />
      ))}
      {ROOF_STARS.map(([x, y], i) => (
        <circle
          key={`r${i}`}
          className={won ? 'star' : undefined}
          cx={x}
          cy={y}
          r="3"
          fill="#fff3c4"
          style={{ opacity: won ? 0.95 : 0, transition: 'opacity 1s ease', animationDelay: `${0.7 + i * 0.3}s` }}
        />
      ))}
      <ellipse
        cx={(NEAR.left + NEAR.right) / 2}
        cy={450}
        rx="230"
        ry="140"
        fill="url(#warmGlow)"
        style={{ opacity: won ? 0.55 : 0, transition: 'opacity 1s ease' }}
      />
    </svg>
  )
}
