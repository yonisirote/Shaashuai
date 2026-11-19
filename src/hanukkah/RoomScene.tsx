/**
 * The cutaway living room where the menorah finds its place.
 *
 * One-point perspective like the sukkah scene, but we stand *inside* this
 * time: side walls flank a flat back wall that holds two windows and an open
 * door, and through every opening the winter street is visible. That is the
 * game's whole vocabulary — the menorah belongs where the street can see it,
 * and the street light spilling onto the floor is the wordless cue.
 *
 * In the finale the room dims, the street turns to night, snow falls, and
 * neighbours stop outside the chosen spot to look at the light.
 */

import { BACK_WALL, COUCH, DOORWAY, DOOR_STOOL, GROUND_Y, MENORAH_START, SIDEBOARD, SPOT_BY_ID, STAGE, TABLE, WINDOW_A, WINDOW_B, type Spot } from './layout'
import { MenorahArt, type MenorahCandles } from './MenorahArt'

const WOOD_DARK = '#6b4a2a'

interface Props {
  /** Once the menorah is placed it stands at this spot. */
  spot: Spot | null
  /** Pulses the street light through the openings while the child carries the menorah. */
  dragging: boolean
  finale: boolean
  /** The lit candles to show in the finale. */
  finaleCandles?: MenorahCandles
  /** Preview mode: draw the waiting menorah on the sideboard. */
  staticMenorah?: boolean
}

export function RoomScene({ spot, dragging, finale, finaleCandles, staticMenorah = false }: Props) {
  const showOpenCue = dragging && !finale

  return (
    <svg viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} width={STAGE.w} height={STAGE.h} className="absolute inset-0">
      <defs>
        <linearGradient id="hk-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efe0c4" />
          <stop offset="100%" stopColor="#d9c39c" />
        </linearGradient>
        <linearGradient id="hk-sidewall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dcc9a4" />
          <stop offset="100%" stopColor="#c9b183" />
        </linearGradient>
        <linearGradient id="hk-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9a6b41" />
          <stop offset="100%" stopColor="#6f4a2c" />
        </linearGradient>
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
        <radialGradient id="hk-duskPool">
          <stop offset="0%" stopColor="#96aae6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#96aae6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hk-warmSpill">
          <stop offset="0%" stopColor="#ffca6b" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#ffca6b" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffca6b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hk-lampPool">
          <stop offset="0%" stopColor="#ffd97a" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffd97a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hk-lampGlow">
          <stop offset="0%" stopColor="#ffd97a" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#ffd97a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ---------------- shell ---------------- */}
      <rect x={0} y={0} width={STAGE.w} height={76} fill="#c4ae86" />
      <polygon points={`0,28 ${BACK_WALL.left},72 ${BACK_WALL.left},${GROUND_Y} 0,${GROUND_Y + 52}`} fill="url(#hk-sidewall)" />
      <polygon points={`${STAGE.w},28 ${BACK_WALL.right},72 ${BACK_WALL.right},${GROUND_Y} ${STAGE.w},${GROUND_Y + 52}`} fill="url(#hk-sidewall)" />
      <rect x={BACK_WALL.left} y={BACK_WALL.top} width={BACK_WALL.right - BACK_WALL.left} height={GROUND_Y - BACK_WALL.top} fill="url(#hk-wall)" />
      <rect x={0} y={GROUND_Y} width={STAGE.w} height={STAGE.h - GROUND_Y} fill="url(#hk-floor)" />

      {/* floorboards converging slightly, like the schach slots */}
      <g stroke="#5d3d24" strokeWidth={2} opacity=".35">
        <path d={`M240,560 L180,760`} />
        <path d={`M400,560 L380,760`} />
        <path d={`M560,560 L560,760`} />
        <path d={`M720,560 L740,760`} />
        <path d={`M880,560 L960,760`} />
        <path d={`M240,560 H960`} />
        <path d={`M120,640 H1080`} />
        <path d={`M40,700 H1160`} />
      </g>

      {/* baseboard + coving */}
      <rect x={BACK_WALL.left} y={GROUND_Y - 12} width={BACK_WALL.right - BACK_WALL.left} height={12} fill="#8a6a45" />
      <rect x={BACK_WALL.left} y={BACK_WALL.top} width={BACK_WALL.right - BACK_WALL.left} height={7} fill="#c4ae86" opacity=".8" />
      <path d={`M${BACK_WALL.left},72 H${BACK_WALL.right}`} stroke="rgba(0,0,0,.14)" strokeWidth={4} />

      {/* ---------------- rug + lamp ---------------- */}
      <g>
        <ellipse cx={620} cy={658} rx={240} ry={50} fill="#b8524e" />
        <ellipse cx={620} cy={658} rx={240} ry={50} fill="none" stroke="#8a3a36" strokeWidth={5} />
        <ellipse cx={620} cy={658} rx={182} ry={36} fill="none" stroke="#e0b26a" strokeWidth={6} opacity=".85" />
      </g>
      <g>
        <line x1={600} y1={0} x2={600} y2={58} stroke="#3a2a1d" strokeWidth={3} />
        <path d="M578,58 L622,58 L636,96 L564,96 Z" fill="#e8a54b" stroke={WOOD_DARK} strokeWidth={2.5} />
        <circle cx={600} cy={102} r={7} fill="#fff3c4" />
        <ellipse
          cx={600}
          cy={330}
          rx={260}
          ry={160}
          fill="url(#hk-lampPool)"
          style={{ opacity: finale ? 0.06 : 0.32, transition: 'opacity 1.2s ease' }}
        />
      </g>

      {/* ---------------- wall + corner furniture ---------------- */}
      {/* picture between the left window and the door */}
      <g>
        <rect x={437} y={190} width={44} height={62} rx={3} fill="#6b4a2a" />
        <rect x={442} y={195} width={34} height={52} rx={2} fill="#cfe3ef" />
        <polygon points="442,247 456,222 470,247" fill="#7ba7c9" />
        <polygon points="460,247 474,228 476,247" fill="#94bccf" />
        <circle cx={450} cy={205} r={4.5} fill="#f6d97a" />
      </g>

      {/* plant in the back-right corner */}
      <g>
        <path d="M905,522 C898,488 912,470 922,452 C924,476 920,494 916,522 Z" fill="#4f8f49" />
        <path d="M925,522 C928,484 944,466 950,446 C950,474 940,500 936,522 Z" fill="#3f8a37" />
        <path d="M915,522 C908,496 893,486 886,478 C894,492 902,506 906,522 Z" fill="#61a758" />
        <path d="M890,522 C886,538 934,538 940,522 L944,556 L886,556 Z" fill="#c85a38" stroke="#5c2818" strokeWidth={2.5} />
        <rect x={886} y={516} width={58} height={10} rx={3} fill="#de6d49" stroke="#5c2818" strokeWidth={2} />
      </g>

      {/* sideboard: where the menorah waits */}
      <g>
        <rect x={SIDEBOARD.x} y={SIDEBOARD.y - 6} width={SIDEBOARD.w} height={16} rx={4} fill="#c49a63" stroke={WOOD_DARK} strokeWidth={2.5} />
        <rect x={SIDEBOARD.x + 8} y={SIDEBOARD.y + 10} width={SIDEBOARD.w - 16} height={76} rx={5} fill="#a9713c" stroke={WOOD_DARK} strokeWidth={2.5} />
        <rect x={SIDEBOARD.x + 18} y={SIDEBOARD.y + 22} width={SIDEBOARD.w - 36} height={10} rx={4} fill="#8f5a2d" />
        <rect x={SIDEBOARD.x + 18} y={SIDEBOARD.y + 42} width={SIDEBOARD.w - 36} height={10} rx={4} fill="#8f5a2d" />
        <circle cx={SIDEBOARD.x + 30} cy={SIDEBOARD.y + 27} r={3.2} fill="#6b4a2a" />
        <circle cx={SIDEBOARD.x + 30} cy={SIDEBOARD.y + 47} r={3.2} fill="#6b4a2a" />
        <rect x={SIDEBOARD.x + 10} y={SIDEBOARD.y + 86} width={14} height={16} fill="#8f5a2d" stroke={WOOD_DARK} strokeWidth={2} />
        <rect x={SIDEBOARD.x + SIDEBOARD.w - 24} y={SIDEBOARD.y + 86} width={14} height={16} fill="#8f5a2d" stroke={WOOD_DARK} strokeWidth={2} />
      </g>

      {/* the couch, against the right side wall */}
      <g>
        <rect x={COUCH.x} y={COUCH.y} width={COUCH.w} height={72} rx={16} fill="#a8524c" stroke="#7a3430" strokeWidth={2.5} />
        <line x1={COUCH.x + COUCH.w / 2} y1={COUCH.y + 6} x2={COUCH.x + COUCH.w / 2} y2={COUCH.y + 66} stroke="#7a3430" strokeWidth={3} />
        <rect x={COUCH.x - 8} y={COUCH.y + 60} width={COUCH.w + 16} height={44} rx={14} fill="#b8605a" stroke="#7a3430" strokeWidth={2.5} />
        <rect x={COUCH.x + 10} y={COUCH.y + 52} width={62} height={12} rx={6} fill="#c9756e" />
        <rect x={COUCH.x + COUCH.w - 72} y={COUCH.y + 52} width={62} height={12} rx={6} fill="#c9756e" />
        <rect x={COUCH.x + 6} y={COUCH.y + 100} width={16} height={16} fill="#7a3430" />
        <rect x={COUCH.x + COUCH.w - 22} y={COUCH.y + 100} width={16} height={16} fill="#7a3430" />
      </g>

      {/* the table under the left window: the tempting wrong spot */}
      <g>
        <rect x={TABLE.x - 10} y={TABLE.y} width={TABLE.w + 20} height={16} rx={4} fill="#c49a63" stroke={WOOD_DARK} strokeWidth={2.5} />
        <rect x={TABLE.x + 6} y={TABLE.y + 16} width={12} height={84} fill="#8f5a2d" stroke={WOOD_DARK} strokeWidth={2} />
        <rect x={TABLE.x + TABLE.w - 18} y={TABLE.y + 16} width={12} height={84} fill="#8f5a2d" stroke={WOOD_DARK} strokeWidth={2} />
        <ellipse cx={TABLE.x + TABLE.w / 2} cy={TABLE.y + 92} rx={TABLE.w * 0.62} ry={9} fill="rgba(0,0,0,.16)" />
      </g>

      {/* street light spilling in through the openings: the "visible" cue */}
      {[
        { cx: WINDOW_A.x + WINDOW_A.w / 2, cy: 640, rx: 95 },
        { cx: WINDOW_B.x + WINDOW_B.w / 2, cy: 640, rx: 95 },
        { cx: DOORWAY.x + DOORWAY.w / 2, cy: 668, rx: 115 },
      ].map((p) => (
        <ellipse
          key={p.cx}
          className={showOpenCue ? 'hk-glow-pulse' : undefined}
          cx={p.cx}
          cy={p.cy}
          rx={p.rx}
          ry={26}
          fill="url(#hk-duskPool)"
          style={{ opacity: showOpenCue ? 0.95 : 0.55, transition: 'opacity .3s ease' }}
        />
      ))}

      {/* in the finale the room dims; the openings draw over the dim, crisp */}
      {finale && <rect x={0} y={28} width={STAGE.w} height={STAGE.h - 28} fill="#0a1128" opacity=".5" />}

      {/* ---------------- the three openings ---------------- */}
      <WindowArt x={WINDOW_A.x} y={WINDOW_A.y} w={WINDOW_A.w} h={WINDOW_A.h} night={finale} cue={showOpenCue} people={finale && spot === 'windowA' ? 'two' : 'none'} seed={0} />
      <WindowArt x={WINDOW_B.x} y={WINDOW_B.y} w={WINDOW_B.w} h={WINDOW_B.h} night={finale} cue={showOpenCue} people={finale && spot === 'windowB' ? 'two' : 'none'} seed={1} />
      <DoorArt night={finale} cue={showOpenCue} people={finale && spot === 'door' ? 'three' : 'none'} />

      {/* ---------------- the menorah ---------------- */}
      {spot && (
        <g>
          {finale && (
            <>
              <ellipse cx={SPOT_BY_ID[spot].anchor.x} cy={SPOT_BY_ID[spot].anchor.y - 30} rx={150} ry={70} fill="url(#hk-warmSpill)" opacity=".8" />
              <ellipse cx={SPOT_BY_ID[spot].anchor.x} cy={SPOT_BY_ID[spot].anchor.y - 10} rx={300} ry={130} fill="url(#hk-warmSpill)" opacity=".28" />
            </>
          )}
          {finale && finaleCandles ? (
            <MenorahArt cx={SPOT_BY_ID[spot].anchor.x} baseY={SPOT_BY_ID[spot].anchor.y} s={0.19} {...finaleCandles} />
          ) : (
            <MenorahArt
              cx={SPOT_BY_ID[spot].anchor.x}
              baseY={SPOT_BY_ID[spot].anchor.y}
              s={0.19}
              branch={Array.from({ length: 8 }, () => null)}
              shamash={null}
              litBranch={Array.from({ length: 8 }, () => false)}
              shamashLit={false}
            />
          )}
        </g>
      )}
      {staticMenorah && (
        <MenorahArt
          cx={MENORAH_START.x}
          baseY={MENORAH_START.y}
          s={0.19}
          branch={Array.from({ length: 8 }, () => null)}
          shamash={null}
          litBranch={Array.from({ length: 8 }, () => false)}
          shamashLit={false}
        />
      )}
    </svg>
  )
}

// ---------------------------------------------------------------- openings

/** The street beyond an opening: dusk sky, house silhouettes, a lit lamp, snow.
 *  Shared with the close-up, so both scenes show the very same street. */
export function StreetView({ x, y, w, h, night, door, warmSpill, people, seed, stool = false }: {
  x: number
  y: number
  w: number
  h: number
  night: boolean
  door: boolean
  warmSpill: boolean
  people: 'none' | 'two' | 'three'
  seed: number
  /** The stool just outside the door: an outdoor menorah stands on it. */
  stool?: boolean
}) {
  const horizon = y + h * 0.56
  const walkTop = y + h * (door ? 0.5 : 0.62)
  const lampX = x + w * (door ? 0.24 : 0.72)
  const lampTop = y + h * 0.16

  return (
    <g>
      <clipPath id={`hk-clip-${x}-${y}`}>
        <rect x={x} y={y} width={w} height={h} rx={door ? 0 : 4} />
      </clipPath>
      <g clipPath={`url(#hk-clip-${x}-${y})`}>
        <rect x={x} y={y} width={w} height={h} fill={night ? 'url(#hk-streetSkyN)' : 'url(#hk-streetSky)'} />
        {night && (
          <g fill="#fdf6d8" opacity=".9">
            <circle cx={x + w * 0.2} cy={y + h * 0.12} r={1.8} />
            <circle cx={x + w * 0.42} cy={y + h * 0.2} r={1.4} />
            <circle cx={x + w * 0.66} cy={y + h * 0.09} r={1.9} />
            <circle cx={x + w * 0.86} cy={y + h * 0.17} r={1.5} />
            <circle cx={x + w * 0.55} cy={y + h * 0.3} r={1.3} />
          </g>
        )}

        {/* house silhouettes on the horizon, one window glowing */}
        <g fill={night ? '#171c34' : '#2a2f52'}>
          <polygon points={`${x - 6},${horizon + 26} ${x + w * 0.22},${horizon + 26} ${x + w * 0.22},${horizon - 10} ${x + w * 0.11},${horizon - 34} ${x - 6},${horizon - 10}`} />
          <polygon points={`${x + w * 0.32},${horizon + 26} ${x + w * 0.72},${horizon + 26} ${x + w * 0.72},${horizon - 6} ${x + w * 0.52},${horizon - 26} ${x + w * 0.32},${horizon - 6}`} />
          <rect x={x + w * 0.8} y={horizon - 8} width={w * 0.26} height={34} />
        </g>
        <g fill="#ffd97a">
          <rect x={x + w * 0.4} y={horizon + 2} width={7} height={8} rx={1.5} />
          <rect x={x + w * 0.56} y={horizon + 8} width={6} height={7} rx={1.5} opacity=".8" />
          <rect x={x + w * 0.13} y={horizon + 6} width={5} height={7} rx={1.5} opacity=".7" />
        </g>

        {/* sidewalk under a street lamp */}
        <rect x={x} y={walkTop} width={w} height={y + h - walkTop} fill={night ? '#6f7a92' : '#a8b3c9'} />
        <rect x={x} y={walkTop} width={w} height={5} fill={night ? '#8a93ab' : '#c3ccdd'} />
        <g stroke={night ? '#5c657c' : '#93a0b8'} strokeWidth={1.6} opacity=".7">
          <line x1={x + w * 0.18} y1={walkTop + 5} x2={x + w * 0.05} y2={y + h} />
          <line x1={x + w * 0.52} y1={walkTop + 5} x2={x + w * 0.45} y2={y + h} />
          <line x1={x + w * 0.86} y1={walkTop + 5} x2={x + w * 0.9} y2={y + h} />
        </g>
        <line x1={lampX} y1={walkTop + 4} x2={lampX} y2={lampTop} stroke="#33395c" strokeWidth={4} />
        <circle cx={lampX} cy={lampTop - 2} r={5} fill="#33395c" />
        <circle cx={lampX} cy={lampTop - 2} r={20} fill="url(#hk-lampGlow)" />
        <ellipse cx={lampX} cy={walkTop + 26} rx={30} ry={9} fill="url(#hk-lampGlow)" opacity=".55" />

        {/* the stoop for the doorway */}
        {door && (
          <g>
            <rect x={x} y={y + h - 16} width={w} height={8} fill="#a99070" />
            <rect x={x + 10} y={y + h - 8} width={w - 20} height={8} fill="#8a7052" />
          </g>
        )}

        {/* warm menorah light spilling out onto the street, from where the
            menorah actually stands when it is by this door */}
        {warmSpill && (() => {
          const spillX = stool ? DOOR_STOOL.x + DOOR_STOOL.w / 2 : x + w / 2
          return (
            <>
              <ellipse cx={spillX} cy={y + h - 34} rx={w * 0.6} ry={h * 0.3} fill="url(#hk-warmSpill)" opacity=".85" />
              <ellipse cx={spillX} cy={walkTop + 22} rx={w * 0.52} ry={12} fill="url(#hk-warmSpill)" opacity=".6" />
            </>
          )
        })()}

        {/* neighbours who stopped to look at the light */}
        {people === 'two' && (
          <g>
            <Person x={x + w * 0.32} y={y + h * 0.8} h={h * 0.3} wave />
            <Person x={x + w * 0.66} y={y + h * 0.78} h={h * 0.28} />
          </g>
        )}
        {people === 'three' && (
          <g>
            <Person x={x + w * 0.22} y={y + h * 0.84} h={h * 0.2} wave />
            <Person x={x + w * 0.52} y={y + h * 0.86} h={h * 0.21} />
            <Person x={x + w * 0.78} y={y + h * 0.85} h={h * 0.14} />
            <Dog x={x + w * 0.36} y={y + h * 0.93} />
          </g>
        )}

        {/* the stool outside on the walkway, raised, beside the post opposite
            the mezuzah: closer than the neighbours, so it draws in front */}
        {stool && (
          <g data-stool>
            <ellipse cx={DOOR_STOOL.x + DOOR_STOOL.w / 2} cy={510} rx={34} ry={5} fill="rgba(0,0,0,.18)" />
            <rect x={DOOR_STOOL.x + 6} y={DOOR_STOOL.y + DOOR_STOOL.h} width={9} height={48} fill="#8f5a2d" stroke={WOOD_DARK} strokeWidth={1.8} />
            <rect x={DOOR_STOOL.x + DOOR_STOOL.w - 15} y={DOOR_STOOL.y + DOOR_STOOL.h} width={9} height={48} fill="#8f5a2d" stroke={WOOD_DARK} strokeWidth={1.8} />
            <rect x={DOOR_STOOL.x} y={DOOR_STOOL.y} width={DOOR_STOOL.w} height={DOOR_STOOL.h} rx={3} fill="#c49a63" stroke={WOOD_DARK} strokeWidth={2} />
            <rect x={DOOR_STOOL.x} y={DOOR_STOOL.y + DOOR_STOOL.h} width={DOOR_STOOL.w} height={7} fill="#8f6a3d" />
          </g>
        )}

        {/* snow */}
        <g fill="#fff" opacity=".85">
          {[0.14, 0.38, 0.62, 0.84, 0.26, 0.72].map((fx, i) => (
            <circle
              key={i}
              className="hk-snow"
              cx={x + w * fx}
              cy={y + 6 + (i % 3) * 14}
              r={1.6 + (i % 3) * 0.5}
              style={{
                ['--dur' as string]: `${4.2 + (i % 4) * 1.4 + seed * 0.7}s`,
                animationDelay: `${i * 1.15 + seed * 0.6}s`,
              }}
            />
          ))}
        </g>
      </g>
    </g>
  )
}

function WindowArt({ x, y, w, h, night, cue, people, seed }: {
  x: number
  y: number
  w: number
  h: number
  night: boolean
  cue: boolean
  people: 'none' | 'two' | 'three'
  seed: number
}) {
  return (
    <g>
      {/* casing */}
      <rect x={x - 9} y={y - 9} width={w + 18} height={h + 18} rx={5} fill="#a9713c" stroke={WOOD_DARK} strokeWidth={2.5} />
      <StreetView x={x} y={y} w={w} h={h} night={night} door={false} warmSpill={people !== 'none'} people={people} seed={seed} />
      {/* mullions in front of the street */}
      <g stroke={WOOD_DARK} strokeWidth={4}>
        <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} />
        <line x1={x} y1={y + h * 0.44} x2={x + w} y2={y + h * 0.44} />
      </g>
      <g stroke="#c49a63" strokeWidth={1.6} opacity=".9">
        <line x1={x + w / 2} y1={y + 2} x2={x + w / 2} y2={y + h - 2} />
        <line x1={x + 2} y1={y + h * 0.44} x2={x + w - 2} y2={y + h * 0.44} />
      </g>
      {/* glass sheen */}
      <polygon points={`${x + 8},${y + h - 8} ${x + 26},${y + h - 8} ${x + 40},${y + 6} ${x + 22},${y + 6}`} fill="#fff" opacity=".12" />
      {/* the cue: warm light in the opening while carrying the menorah */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill="#ffd97a"
        className={cue ? 'hk-glow-pulse' : undefined}
        style={{ opacity: cue ? 0.14 : 0, transition: 'opacity .3s ease' }}
      />
      {/* sill shelf the menorah stands on */}
      <rect x={x - 12} y={y + h} width={w + 24} height={9} rx={3} fill="#c49a63" stroke={WOOD_DARK} strokeWidth={2} />
      <rect x={x - 12} y={y + h + 9} width={w + 24} height={12} rx={3} fill="#8f6a3d" stroke={WOOD_DARK} strokeWidth={2} />
    </g>
  )
}

function DoorArt({ night, cue, people }: { night: boolean; cue: boolean; people: 'none' | 'two' | 'three' }) {
  const { x, y, w, h } = DOORWAY
  return (
    <g>
      {/* casing */}
      <rect x={x - 11} y={y - 11} width={w + 22} height={h + 11} rx={4} fill="#a9713c" stroke={WOOD_DARK} strokeWidth={2.5} />
      {/* the mezuzah, high on the left-hand post as we face the door — the
          right of those walking in. The menorah's stool stands opposite it. */}
      <g data-mezuzah transform="rotate(-14 500 192)">
        <rect x={495} y={178} width={9} height={28} rx={2.5} fill="#3d2c1c" stroke="#241708" strokeWidth={1.4} />
        <rect x={497.5} y={183} width={4} height={18} rx={2} fill="#5a4228" />
      </g>
      <StreetView x={x} y={y} w={w} h={h} night={night} door warmSpill={people !== 'none'} people={people} seed={2} stool />
      {/* the cue */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill="#ffd97a"
        className={cue ? 'hk-glow-pulse' : undefined}
        style={{ opacity: cue ? 0.14 : 0, transition: 'opacity .3s ease' }}
      />
      {/* threshold */}
      <rect x={x - 13} y={GROUND_Y - 6} width={w + 26} height={14} rx={3} fill="#8f6a3d" stroke={WOOD_DARK} strokeWidth={2} />
    </g>
  )
}

// ---------------------------------------------------------------- silhouettes

function Person({ x, y, h, wave }: { x: number; y: number; h: number; wave?: boolean }) {
  const head = h * 0.26
  return (
    <g fill="#10182e" stroke="#10182e">
      <circle cx={x} cy={y - h + head} r={head} stroke="none" />
      <path
        d={`M${x - h * 0.17},${y - h + head * 2.2} Q${x},${y - h + head * 1.7} ${x + h * 0.17},${y - h + head * 2.2} L${x + h * 0.13},${y} L${x - h * 0.13},${y} Z`}
        stroke="none"
      />
      <path
        d={wave ? `M${x + h * 0.14},${y - h * 0.66} L${x + h * 0.42},${y - h * 0.94}` : `M${x - h * 0.14},${y - h * 0.66} L${x - h * 0.32},${y - h * 0.44}`}
        strokeWidth={h * 0.08}
        strokeLinecap="round"
      />
    </g>
  )
}

function Dog({ x, y }: { x: number; y: number }) {
  return (
    <g fill="#10182e">
      <ellipse cx={x} cy={y - 13} rx={15} ry={8.5} />
      <circle cx={x + 13} cy={y - 19} r={5.5} />
      <path d={`M${x - 13},${y - 17} Q${x - 20},${y - 24} ${x - 16},${y - 27}`} stroke="#10182e" strokeWidth={3} fill="none" strokeLinecap="round" />
      <rect x={x - 10} y={y - 7} width={3.4} height={7} rx={1.5} />
      <rect x={x - 3} y={y - 7} width={3.4} height={7} rx={1.5} />
      <rect x={x + 4} y={y - 7} width={3.4} height={7} rx={1.5} />
      <rect x={x + 9} y={y - 7} width={3.4} height={7} rx={1.5} />
    </g>
  )
}
