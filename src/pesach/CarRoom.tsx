/**
 * The last room is the car: a cutaway, parked in the driveway at night. The
 * near side is peeled away so a child can search the glovebox, the seats, the
 * console, the mats and the trunk. Same stage coordinates as every other room.
 */

import { STAGE } from './layout'

const OUT = '#0d1119'

export function CarRoom() {
  return (
    <svg viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} width={STAGE.w} height={STAGE.h} className="absolute inset-0">
      <defs>
        <linearGradient id="ps-car-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080f22" />
          <stop offset="62%" stopColor="#16233d" />
          <stop offset="100%" stopColor="#2a3450" />
        </linearGradient>
        <linearGradient id="ps-car-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a8590" />
          <stop offset="55%" stopColor="#2f6570" />
          <stop offset="100%" stopColor="#1c3d46" />
        </linearGradient>
        <linearGradient id="ps-car-interior" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a4234" />
          <stop offset="100%" stopColor="#33251d" />
        </linearGradient>
        <radialGradient id="ps-car-lamp">
          <stop offset="0%" stopColor="#ffd489" stopOpacity=".5" />
          <stop offset="100%" stopColor="#ffd489" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ps-car-moon">
          <stop offset="0%" stopColor="#cfe2ff" stopOpacity=".28" />
          <stop offset="100%" stopColor="#cfe2ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ps-car-contact">
          <stop offset="0%" stopColor="#020407" stopOpacity=".66" />
          <stop offset="55%" stopColor="#020407" stopOpacity=".3" />
          <stop offset="100%" stopColor="#020407" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ---------------- night outside ---------------- */}
      <rect width={STAGE.w} height={STAGE.h} fill="url(#ps-car-sky)" />
      <circle cx={930} cy={104} r={122} fill="url(#ps-car-moon)" />
      <circle cx={930} cy={104} r={30} fill="#e9edd9" />
      <circle cx={920} cy={96} r={24} fill="#dfe5cf" opacity=".55" />
      {[
        [90, 92], [180, 150], [270, 78], [420, 120], [520, 66], [640, 150], [760, 86], [1070, 176], [1140, 90],
        [330, 190], [860, 196], [1010, 50], [60, 230], [700, 30],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.4 : 1.5} fill="#f3efd8" opacity={0.35 + (i % 4) * 0.13} />
      ))}

      {/* distant hedge + driveway */}
      <path d="M0,606 Q150,570 300,596 Q450,622 600,590 Q760,558 910,594 Q1060,626 1200,592 L1200,760 L0,760 Z" fill="#0b1526" />
      <path d="M0,650 Q300,630 600,646 Q900,662 1200,640 L1200,760 L0,760 Z" fill="#151a24" />
      <path d="M0,708 Q300,690 600,704 Q900,718 1200,698 L1200,760 L0,760 Z" fill="#1b1f28" />
      <path d="M0,716 H1200" stroke="#2a2f38" strokeWidth={3} opacity=".7" />

      {/* streetlamp at the far right, off the car's nose */}
      <g>
        <rect x={1136} y={286} width={8} height={386} fill="#242c38" />
        <path d="M1140,286 Q1140,250 1104,250 L1096,250" fill="none" stroke="#242c38" strokeWidth={8} strokeLinecap="round" />
        <path d="M1084,246 L1112,246 L1108,272 L1088,272 Z" fill="#d9b16a" />
        <ellipse cx={1098} cy={520} rx={190} ry={170} fill="url(#ps-car-lamp)" />
        <rect x={1122} y={664} width={36} height={10} rx={4} fill="#242c38" />
      </g>

      {/* ---------------- the car ---------------- */}
      <g>
        {/* ground shadow */}
        <ellipse cx={620} cy={712} rx={536} ry={40} fill="#05080e" opacity=".7" />

        {/* wheel wells */}
        <circle cx={320} cy={682} r={86} fill="#070b12" />
        <circle cx={940} cy={682} r={86} fill="#070b12" />

        {/* body shell */}
        <path
          d="M116,646
             L116,592 Q116,562 158,548
             L300,505
             L392,388 Q414,354 462,347
             L848,347 Q900,351 926,390
             L982,505
             L1082,540 Q1124,554 1124,590
             L1124,646 Q1124,682 1086,682
             L1008,682 L1008,660 L252,660 L252,682
             L150,682 Q116,682 116,646 Z"
          fill="url(#ps-car-body)"
          stroke={OUT}
          strokeWidth={3}
        />
        <path
          d="M150,556 Q200,534 300,512 L390,394 Q410,364 458,358 L846,358 Q888,362 910,394 L972,512 L1080,548 Q1112,560 1112,590"
          fill="none"
          stroke="#7db2bb"
          strokeWidth={2.4}
          opacity=".55"
        />
        <path d="M120,646 H240 M1010,646 H1120" stroke="#74a6af" strokeWidth={2} opacity=".4" />

        {/* cutaway interior */}
        <path
          d="M186,632
             L186,596 Q186,574 224,560
             L330,520
             L420,410 Q440,386 474,382
             L818,382 Q854,386 874,414
             L932,520
             L1038,558 Q1072,568 1072,596
             L1072,626 Q1072,646 1046,646
             L210,646 Q186,646 186,632 Z"
          fill="url(#ps-car-interior)"
          stroke="#1c2a30"
          strokeWidth={3}
        />
        <path
          d="M418,410 Q440,386 474,382 L818,382 Q854,386 874,414 L892,448 Q640,432 400,448 Z"
          fill="#8a705a"
          opacity=".35"
        />
        <path
          d="M418,410 Q440,386 474,382 L818,382 Q854,386 874,414"
          fill="none"
          stroke="#b1977f"
          strokeWidth={2.4}
          opacity=".45"
        />

        {/* far-side windows: night glass beyond the seats */}
        <path d="M470,386 L548,386 L548,470 L446,470 Z" fill="#162a3f" opacity=".85" />
        <path d="M578,386 L728,386 L728,470 L578,470 Z" fill="#162a3f" opacity=".85" />
        <path d="M758,386 L840,392 L866,470 L758,470 Z" fill="#162a3f" opacity=".85" />
        <path d="M474,388 L542,388 L542,462 L454,462 Z" fill="none" stroke="#3a5a72" strokeWidth={2} opacity=".5" />
        <path d="M582,388 L722,388 L722,462 L582,462 Z" fill="none" stroke="#3a5a72" strokeWidth={2} opacity=".5" />

        {/* interior floor */}
        <path d="M208,610 L1060,610 L1060,646 L208,646 Z" fill="#3a2a22" />
        <path d="M220,616 H1050 M240,628 H1040" stroke="#4c382c" strokeWidth={2} opacity=".7" />
        <path d="M520,612 Q640,600 760,612" fill="none" stroke="#5a4334" strokeWidth={2} opacity=".6" />

        {/* dashboard */}
        <path
          d="M208,560 Q208,520 250,508 L420,472 Q462,464 482,490 L500,560 L500,600 L208,600 Z"
          fill="#241d1a"
          stroke="#12100f"
          strokeWidth={3}
        />
        <path d="M222,548 Q240,518 280,508 L410,480" fill="none" stroke="#4a3c34" strokeWidth={3} opacity=".8" />
        <rect x={220} y={506} width={54} height={36} rx={5} fill="#171a1e" stroke="#3a4148" strokeWidth={2} />
        <circle cx={236} cy={524} r={7} fill="none" stroke="#8f9ba3" strokeWidth={2} />
        <circle cx={256} cy={524} r={7} fill="none" stroke="#8f9ba3" strokeWidth={2} />
        <rect x={296} y={496} width={76} height={26} rx={5} fill="#1a1a1c" />
        <circle cx={314} cy={509} r={6} fill="#8b6c3f" />
        <circle cx={338} cy={509} r={6} fill="#8b6c3f" />

        {/* glovebox cavity (the cover lands over this) */}
        <rect x={335} y={482} width={114} height={54} rx={7} fill="#0c0a09" />
        <rect x={335} y={482} width={114} height={54} rx={7} fill="none" stroke="#3a2a22" strokeWidth={2.5} />

        {/* steering wheel */}
        <g transform="translate(104 44)">
          <circle cx={322} cy={404} r={52} fill="none" stroke="#151312" strokeWidth={13} />
          <circle cx={322} cy={404} r={52} fill="none" stroke="#5a514a" strokeWidth={3} />
          <circle cx={322} cy={404} r={12} fill="#2a2622" stroke="#5a514a" strokeWidth={2.5} />
          <path d="M322,416 V452 M270,404 H374" stroke="#3b3530" strokeWidth={9} strokeLinecap="round" />
          <path d="M322,352 V344" stroke="#3b3530" strokeWidth={11} strokeLinecap="round" />
        </g>

        {/* front seat: base + backrest, cushion is the interactive cover */}
        <g>
          <ellipse cx={610} cy={646} rx={108} ry={16} fill="url(#ps-car-contact)" opacity=".6" />
          <rect x={492} y={392} width={118} height={200} rx={26} fill="#5a3a33" stroke="#2a1a16" strokeWidth={3} />
          <rect x={506} y={378} width={90} height={38} rx={14} fill="#4a2f2a" stroke="#2a1a16" strokeWidth={2.5} />
          <path d="M516,414 Q548,406 580,412" stroke="#8a5f52" strokeWidth={2.4} fill="none" opacity=".55" />
          <path d="M502,464 Q550,458 600,464 M502,500 Q550,494 600,500" stroke="#4a2f2a" strokeWidth={2} fill="none" opacity=".6" />
          <path d="M502,522 H602 M502,554 H602" stroke="#3f2823" strokeWidth={2.4} opacity=".75" />
          <rect x={530} y={564} width={172} height={70} rx={14} fill="#3f2924" stroke="#241512" strokeWidth={3} />
          <path d="M548,628 H690" stroke="#1c120f" strokeWidth={4} />
        </g>

        {/* back seat */}
        <g>
          <ellipse cx={856} cy={646} rx={112} ry={16} fill="url(#ps-car-contact)" opacity=".55" />
          <rect x={752} y={432} width={196} height={128} rx={22} fill="#553831" stroke="#2a1a16" strokeWidth={3} />
          <path d="M768,462 H932 M768,500 H932" stroke="#3f2823" strokeWidth={2.4} opacity=".8" />
          <path d="M766,444 Q856,436 934,444" stroke="#7d5448" strokeWidth={2.2} fill="none" opacity=".4" />
          <rect x={752} y={564} width={196} height={70} rx={14} fill="#3b2722" stroke="#241512" strokeWidth={3} />
          <path d="M770,628 H932" stroke="#1c120f" strokeWidth={4} />
        </g>

        {/* centre console body */}
        <g>
          <ellipse cx={748} cy={636} rx={52} ry={10} fill="url(#ps-car-contact)" opacity=".55" />
          <rect x={704} y={552} width={88} height={80} rx={10} fill="#2c211c" stroke="#171310" strokeWidth={2.5} />
          <rect x={716} y={566} width={64} height={18} rx={5} fill="#0c0a09" />
          <circle cx={734} cy={574} r={4} fill="#8b6c3f" />
          <circle cx={762} cy={574} r={4} fill="#8b6c3f" />
          <path d="M712,602 Q748,608 784,602" stroke="#4a3c34" strokeWidth={1.6} fill="none" opacity=".6" />
        </g>

        {/* trunk cavity */}
        <g>
          <ellipse cx={1032} cy={612} rx={88} ry={12} fill="url(#ps-car-contact)" opacity=".5" />
          <path d="M954,502 L1108,516 L1108,610 Q1030,620 954,606 Z" fill="#1a1512" stroke="#0d0b09" strokeWidth={3} />
          <path d="M966,522 Q1032,534 1094,534" fill="none" stroke="#4a382c" strokeWidth={2} opacity=".8" />
          <path d="M966,586 Q1032,594 1094,588" fill="none" stroke="#4a382c" strokeWidth={2} opacity=".6" />
          <circle cx={1080} cy={548} r={17} fill="none" stroke="#3a2e25" strokeWidth={6} />
        </g>

        {/* roof lining + dome light */}
        <path d="M462,382 Q640,366 846,382" fill="none" stroke="#6b5545" strokeWidth={8} opacity=".8" />
        <circle cx={638} cy={392} r={7} fill="#c9a86c" opacity=".5" />

        {/* side mirror, headlight, tail light, bumper */}
        <path d="M428,356 Q404,348 396,368 L420,380 Z" fill="#2f6570" stroke={OUT} strokeWidth={2.5} />
        <path d="M126,586 Q110,588 110,604 L126,610 Z" fill="#f2dfb0" opacity=".75" />
        <path d="M1114,560 L1132,566 Q1136,580 1120,584 L1104,578 Z" fill="#c9414e" opacity=".8" />
        <rect x={104} y={624} width={34} height={18} rx={7} fill="#9aa6ad" stroke={OUT} strokeWidth={2} />
        <rect x={1104} y={624} width={36} height={18} rx={7} fill="#9aa6ad" stroke={OUT} strokeWidth={2} />
        <path d="M892,556 Q900,566 892,576" fill="none" stroke="#7d8b92" strokeWidth={2.4} />
        <rect x={390} y={570} width={4} height={44} rx={2} fill="#1b3a42" opacity=".5" />

        {/* wheels */}
        {[320, 940].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={682} r={70} fill="#17181c" stroke="#05070a" strokeWidth={4} />
            <circle cx={cx} cy={682} r={54} fill="#22252b" />
            <circle cx={cx} cy={682} r={38} fill="#8b969d" />
            <circle cx={cx} cy={682} r={32} fill="#b8c1c6" />
            <circle cx={cx} cy={682} r={9} fill="#5c666d" />
            {Array.from({ length: 5 }).map((_, i) => (
              <path
                key={i}
                d={`M${cx},${682} L${cx + Math.cos((i * Math.PI * 2) / 5) * 30},${682 + Math.sin((i * Math.PI * 2) / 5) * 30}`}
                stroke="#6e7a82"
                strokeWidth={5}
                strokeLinecap="round"
              />
            ))}
          </g>
        ))}
        <path d="M250,682 H390 M870,682 H1010" stroke="#0a0d12" strokeWidth={10} opacity=".7" />
      </g>

      {/* candle-warm bounce off the driveway */}
      <ellipse cx={620} cy={714} rx={300} ry={22} fill="#c9a05a" opacity=".05" />
    </svg>
  )
}
