/**
 * SVG fill patterns for placed materials.
 *
 * A wall you filled with "wooden panels" has to *look* like wooden panels, and
 * schach has to look like the branches you dragged in. Patterns are drawn in
 * user space so they line up across the whole wall. Tile sizes are chosen
 * against the real wall size (~255 x 250 stage units) so a panel reads at a
 * believable scale.
 */

export function SurfaceDefs() {
  return (
    <defs>
      {/* ---------------- walls ---------------- */}
      <pattern id="wall-wood-panels" width="20" height="26" patternUnits="userSpaceOnUse">
        <rect width="20" height="26" fill="#c98a4b" />
        <rect width="20" height="26" fill="none" stroke="#9c6a33" strokeWidth="1.6" />
        <path d="M3,7 Q10,4 17,8" stroke="#b57a3c" strokeWidth="1.4" fill="none" />
        <path d="M3,18 Q10,15 17,19" stroke="#b57a3c" strokeWidth="1.4" fill="none" />
      </pattern>

      <pattern id="wall-stone" width="30" height="17" patternUnits="userSpaceOnUse">
        <rect width="30" height="17" fill="#8b949f" />
        <rect x="1" y="1" width="13" height="6.5" rx="1.5" fill="#c7ced6" />
        <rect x="16" y="1" width="13" height="6.5" rx="1.5" fill="#b5bdc6" />
        <rect x="-6.5" y="9.5" width="13" height="6.5" rx="1.5" fill="#b5bdc6" />
        <rect x="8.5" y="9.5" width="13" height="6.5" rx="1.5" fill="#c7ced6" />
        <rect x="23.5" y="9.5" width="13" height="6.5" rx="1.5" fill="#b5bdc6" />
      </pattern>

      <pattern id="wall-bricks" width="28" height="16" patternUnits="userSpaceOnUse">
        <rect width="28" height="16" fill="#d9cfc2" />
        <rect x="1" y="1" width="12" height="6" rx="1" fill="#c85a3c" />
        <rect x="15" y="1" width="12" height="6" rx="1" fill="#b84c30" />
        <rect x="-6" y="9" width="12" height="6" rx="1" fill="#b84c30" />
        <rect x="8" y="9" width="12" height="6" rx="1" fill="#cf6446" />
        <rect x="22" y="9" width="12" height="6" rx="1" fill="#c85a3c" />
      </pattern>

      {/* ---------------- roof (schach) ---------------- */}
      <pattern id="roof-palm" width="38" height="30" patternUnits="userSpaceOnUse">
        <path d="M1,29 Q15,16 36,7" stroke="#2f6b2a" strokeWidth="2" fill="none" />
        <path d="M4,28 Q2,16 11,11 Q13,21 9,28 Z" fill="#66b84f" />
        <path d="M13,24 Q13,12 22,7 Q22,18 18,24 Z" fill="#3f8a37" />
        <path d="M20,20 Q23,11 32,6 Q29,17 24,21 Z" fill="#66b84f" />
        <path d="M11,30 Q16,34 24,33 Q18,28 16,25 Z" fill="#3f8a37" />
        <path d="M23,26 Q30,30 37,28 Q29,23 26,20 Z" fill="#4f9d3f" />
      </pattern>

      <pattern id="roof-bamboo" width="13" height="32" patternUnits="userSpaceOnUse">
        <rect x="1.5" y="0" width="10" height="32" fill="#aec05f" />
        <rect x="1.5" y="0" width="10" height="32" fill="none" stroke="#7f9142" strokeWidth="1.6" />
        <path d="M1.5,12 H11.5 M1.5,24 H11.5" stroke="#8f9f4a" strokeWidth="1.4" />
      </pattern>

      <pattern id="roof-pine" width="22" height="24" patternUnits="userSpaceOnUse">
        <rect width="22" height="24" fill="#2d6637" />
        <g stroke="#4b8f52" strokeWidth="1.6" strokeLinecap="round">
          <path d="M11,12 L18,7 M11,12 L19,11 M11,12 L17,18 M11,12 L4,7 M11,12 L3,11 M11,12 L5,18" />
        </g>
        <g stroke="#245f30" strokeWidth="1.4" strokeLinecap="round">
          <path d="M5,3 L10,1 M17,22 L21,20 M1,20 L5,18" />
        </g>
      </pattern>

      <pattern id="roof-log" width="24" height="30" patternUnits="userSpaceOnUse">
        <rect width="24" height="30" fill="#8a5f34" />
        <rect x="2" width="20" height="30" fill="#a97a44" />
        <path d="M6,0 V30 M11,0 V30 M16,0 V30" stroke="#8a5f34" strokeWidth="1.4" opacity=".7" />
        <path d="M0,0 H24" stroke="#6f4a28" strokeWidth="2" opacity=".6" />
      </pattern>

      {/* ---------------- scenery ---------------- */}
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8fd4f2" />
        <stop offset="55%" stopColor="#bfe8fb" />
        <stop offset="100%" stopColor="#e8f7ff" />
      </linearGradient>

      <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#74c05a" />
        <stop offset="100%" stopColor="#4d9a3c" />
      </linearGradient>

      <radialGradient id="sunGlow">
        <stop offset="40%" stopColor="#fff6b0" />
        <stop offset="62%" stopColor="#ffd75e" />
        <stop offset="72%" stopColor="#ffd75e" stopOpacity="0" />
      </radialGradient>

      <linearGradient id="houseWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f7ead1" />
        <stop offset="100%" stopColor="#e7d2ac" />
      </linearGradient>

      <linearGradient id="floorShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#b09d74" />
        <stop offset="100%" stopColor="#dccdaa" />
      </linearGradient>

      {/* Ambient occlusion on every wall: darkest right under the schach. */}
      <linearGradient id="wallShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0d1b2e" stopOpacity="0.34" />
        <stop offset="35%" stopColor="#0d1b2e" stopOpacity="0.06" />
        <stop offset="100%" stopColor="#0d1b2e" stopOpacity="0.14" />
      </linearGradient>

      <radialGradient id="warmGlow">
        <stop offset="0%" stopColor="#ffd978" stopOpacity="0.9" />
        <stop offset="60%" stopColor="#ffb84d" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#ffb84d" stopOpacity="0" />
      </radialGradient>

      <radialGradient id="contactShadow">
        <stop offset="0%" stopColor="#123018" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#123018" stopOpacity="0" />
      </radialGradient>

      {/* Deep shade cast downward beneath the porch ceiling */}
      <linearGradient id="porchShadeColumn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0f1e36" stopOpacity="0.52" />
        <stop offset="45%" stopColor="#0f1e36" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#0f1e36" stopOpacity="0.42" />
      </linearGradient>

      {/* Warm sunbeams streaming from the sun onto the open-sky sukkah roof */}
      <linearGradient id="sunBeam" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stopColor="#fff8b8" stopOpacity="0.38" />
        <stop offset="65%" stopColor="#fff8b8" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#fff8b8" stopOpacity="0" />
      </linearGradient>
    </defs>
  )
}
