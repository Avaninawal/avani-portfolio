/*
 * Small illustrated scenes for the "Beyond the code" cards. Each one is a 300 x 180 picture that
 * fills its frame. If a real photo exists at public/photos/<name>.jpg it is drawn on top.
 */

function Pine({ x, y, s = 1, fill }) {
  const w = 14 * s
  const h = 40 * s
  return (
    <g fill={fill}>
      <path
        d={`M${x} ${y - h} L${x + w * 0.55} ${y - h * 0.5} H${x + w * 0.25} L${x + w * 0.7} ${y - h * 0.1} H${x - w * 0.7} L${x - w * 0.25} ${y - h * 0.5} H${x - w * 0.55} Z`}
      />
      <rect x={x - 1.2 * s} y={y - h * 0.1} width={2.4 * s} height={h * 0.12} />
    </g>
  )
}

const scenes = {
  volleyball: (
    <>
      <defs>
        <linearGradient id="vb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fc3d8" />
          <stop offset="1" stopColor="#f3d9b4" />
        </linearGradient>
        <linearGradient id="vb-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e5c48d" />
          <stop offset="1" stopColor="#c99d62" />
        </linearGradient>
      </defs>
      <rect width="300" height="180" fill="url(#vb-sky)" />
      <rect y="70" width="300" height="24" fill="#6e9db3" />
      <path d="M0 84 H300" stroke="#fff" strokeOpacity=".5" strokeWidth="1.2" />
      <path d="M0 96 C60 88 120 100 180 92 S270 96 300 90 V180 H0Z" fill="url(#vb-sand)" />
      {/* net */}
      <g stroke="#4a3a2a" strokeWidth="2.4">
        <path d="M44 22 V104" />
        <path d="M256 22 V104" />
      </g>
      <rect x="44" y="24" width="212" height="34" fill="#3b2f25" fillOpacity=".16" />
      <g stroke="#3b2f25" strokeOpacity=".55" strokeWidth=".8">
        {Array.from({ length: 22 }, (_, i) => (
          <path key={i} d={`M${54 + i * 9.6} 24 V58`} />
        ))}
        {Array.from({ length: 4 }, (_, i) => (
          <path key={i} d={`M44 ${32 + i * 8} H256`} />
        ))}
      </g>
      <path d="M44 24 H256" stroke="#f4eadb" strokeWidth="3" />
      {/* ball */}
      <ellipse cx="148" cy="156" rx="46" ry="6" fill="#7b5a34" fillOpacity=".35" />
      <circle cx="148" cy="124" r="36" fill="#f1e4c6" />
      <g fill="none" stroke="#b79a64" strokeWidth="1.6">
        <path d="M148 88 C132 108 132 140 148 160" />
        <path d="M148 88 C164 108 164 140 148 160" />
        <path d="M112 124 C132 116 164 116 184 124" />
        <path d="M118 104 C136 112 160 112 178 104" />
        <path d="M118 144 C136 136 160 136 178 144" />
      </g>
      <circle cx="148" cy="124" r="36" fill="none" stroke="#a88a56" strokeWidth="1.4" />
    </>
  ),

  sunset: (
    <>
      <defs>
        <linearGradient id="ss-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b8503a" />
          <stop offset=".55" stopColor="#ee8f4f" />
          <stop offset="1" stopColor="#f7c987" />
        </linearGradient>
        <linearGradient id="ss-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d97f4a" />
          <stop offset="1" stopColor="#8e4a38" />
        </linearGradient>
        <radialGradient id="ss-glow">
          <stop offset="0" stopColor="#fff2c4" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff2c4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="180" fill="url(#ss-sky)" />
      <circle cx="150" cy="86" r="62" fill="url(#ss-glow)" />
      <circle cx="150" cy="86" r="17" fill="#fff3cf" />
      <path
        d="M0 104 L40 92 L84 102 L130 90 L176 100 L226 88 L300 104 V112 H0Z"
        fill="#7a3d33"
        fillOpacity=".7"
      />
      <rect y="108" width="300" height="72" fill="url(#ss-water)" />
      <g stroke="#ffe3a8" strokeLinecap="round">
        <path d="M128 114 H172" strokeWidth="3" strokeOpacity=".9" />
        <path d="M120 124 H180" strokeWidth="2.6" strokeOpacity=".7" />
        <path d="M112 135 H188" strokeWidth="2.2" strokeOpacity=".5" />
        <path d="M104 147 H196" strokeWidth="2" strokeOpacity=".35" />
        <path d="M96 160 H204" strokeWidth="1.6" strokeOpacity=".22" />
      </g>
      <path d="M232 112 C240 108 280 108 300 112 V122 H232Z" fill="#4a2a24" />
      <Pine x={248} y={118} s={1.1} fill="#4a2a24" />
      <Pine x={266} y={118} s={1.5} fill="#3e211d" />
      <Pine x={286} y={118} s={1.2} fill="#4a2a24" />
      <path d="M0 112 C20 106 40 110 56 112 Z" fill="#4a2a24" />
    </>
  ),

  mountains: (
    <>
      <defs>
        <linearGradient id="mt-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9d6df" />
          <stop offset="1" stopColor="#efe6d3" />
        </linearGradient>
      </defs>
      <rect width="300" height="180" fill="url(#mt-sky)" />
      <path
        d="M0 96 L46 42 L74 70 L108 24 L150 80 L186 46 L226 84 L262 54 L300 90 V180 H0Z"
        fill="#9db0bf"
      />
      <path d="M108 24 L124 46 L112 44 L106 54 L98 42Z" fill="#f6f3ec" />
      <path d="M46 42 L58 58 L50 56 L44 64 L36 54Z" fill="#f6f3ec" />
      <path d="M186 46 L198 62 L190 60 L184 68 L176 58Z" fill="#f6f3ec" />
      <path d="M0 122 L40 92 L82 116 L130 84 L176 112 L224 90 L300 124 V180 H0Z" fill="#6f8a9b" />
      <path
        d="M0 136 C60 124 90 140 150 130 S250 126 300 136 V150 H0Z"
        fill="#e8e2d2"
        fillOpacity=".8"
      />
      <path d="M0 146 L60 124 L120 146 L180 128 L240 148 L300 130 V180 H0Z" fill="#44604f" />
      {[10, 34, 58, 150, 214, 252, 280].map((x, i) => (
        <Pine key={x} x={x} y={176} s={i % 2 ? 1.5 : 1.9} fill="#24382d" />
      ))}
    </>
  ),

  travel: (
    <>
      <defs>
        <linearGradient id="tr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9d5ac" />
          <stop offset="1" stopColor="#f6ead0" />
        </linearGradient>
        <radialGradient id="tr-sun">
          <stop offset="0" stopColor="#fff6dc" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="180" fill="url(#tr-sky)" />
      <circle cx="212" cy="60" r="70" fill="url(#tr-sun)" />
      <path
        d="M0 110 C50 90 110 104 170 92 S260 96 300 88 V180 H0Z"
        fill="#a39466"
        fillOpacity=".55"
      />
      {[22, 70, 120, 168, 226, 276].map((x, i) => (
        <Pine key={x} x={x} y={118 + (i % 2) * 6} s={1.5} fill="#7d7a52" />
      ))}
      <rect y="108" width="300" height="22" fill="#f1e5c6" fillOpacity=".75" />
      <path d="M0 132 C70 118 130 140 200 126 S270 130 300 124 V180 H0Z" fill="#5d6a45" />
      {[8, 48, 96, 150, 196, 244, 286].map((x, i) => (
        <Pine key={x} x={x} y={150 + (i % 3) * 8} s={2.1} fill="#33432e" />
      ))}
      <path
        d="M118 180 C130 160 160 156 176 140 S190 126 200 124"
        fill="none"
        stroke="#e3cf9d"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M118 180 C130 160 160 156 176 140 S190 126 200 124"
        fill="none"
        stroke="#b79a64"
        strokeWidth="1"
        strokeDasharray="5 5"
      />
    </>
  ),

  learning: (
    <>
      <defs>
        <linearGradient id="lr-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ecdcb8" />
          <stop offset="1" stopColor="#d9c395" />
        </linearGradient>
        <radialGradient id="lr-glow">
          <stop offset="0" stopColor="#fff3c9" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff3c9" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="180" fill="url(#lr-bg)" />
      <circle cx="150" cy="64" r="60" fill="url(#lr-glow)" />
      {/* a stack of books */}
      <rect x="82" y="132" width="136" height="22" rx="2" fill="#2f4a3c" />
      <rect x="90" y="110" width="120" height="22" rx="2" fill="#8a4a38" />
      <rect x="98" y="90" width="104" height="20" rx="2" fill="#c4a06a" />
      <g stroke="#f4e9cf" strokeOpacity=".55" strokeWidth="1.2">
        <path d="M92 143 H208" />
        <path d="M100 121 H200" />
        <path d="M108 100 H192" />
      </g>
      <path d="M0 154 H300 V180 H0Z" fill="#8f7447" fillOpacity=".4" />
      {/* a spark of an idea */}
      <g fill="#8f5a2a">
        <path d="M150 28 L156 46 L174 52 L156 58 L150 76 L144 58 L126 52 L144 46Z" />
        <path
          d="M200 40 L203 48 L211 51 L203 54 L200 62 L197 54 L189 51 L197 48Z"
          fillOpacity=".7"
        />
        <path
          d="M102 44 L104 50 L110 52 L104 54 L102 60 L100 54 L94 52 L100 50Z"
          fillOpacity=".7"
        />
      </g>
    </>
  ),

  coffee: (
    <>
      <defs>
        <linearGradient id="cf-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0e0c0" />
          <stop offset="1" stopColor="#d8b987" />
        </linearGradient>
      </defs>
      <rect width="300" height="180" fill="url(#cf-bg)" />
      <rect y="136" width="300" height="44" fill="#6b4a2f" fillOpacity=".55" />
      {/* steam */}
      <g fill="none" stroke="#fff8e6" strokeOpacity=".8" strokeWidth="3" strokeLinecap="round">
        <path d="M130 70 C122 58 138 52 130 38" />
        <path d="M150 72 C142 58 158 50 150 34" />
        <path d="M170 70 C162 58 178 52 170 38" />
      </g>
      {/* cup and saucer */}
      <ellipse cx="150" cy="146" rx="74" ry="9" fill="#f7efdc" />
      <ellipse cx="150" cy="144" rx="74" ry="9" fill="none" stroke="#b79a64" strokeWidth="1.2" />
      <path d="M104 84 H196 V108 C196 130 176 144 150 144 S104 130 104 108Z" fill="#fcf6e8" />
      <path
        d="M196 92 C222 90 222 124 190 124"
        fill="none"
        stroke="#fcf6e8"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <ellipse cx="150" cy="84" rx="46" ry="7" fill="#5a3a22" />
      <path d="M104 84 H196 V108 C196 130 176 144 150 144 S104 130 104 108Z" fill="none" stroke="#b79a64" strokeWidth="1.2" />
    </>
  ),
}

// `fit: 'contain'` shows the whole photo (e.g. a portrait poster) on a `bg` backdrop instead of cropping it.
export default function Scene({ name, label, focus = '50% 50%', fit = 'cover', bg }) {
  const base = import.meta.env.BASE_URL
  return (
    <div className="scene">
      <svg
        viewBox="0 0 300 180"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        {scenes[name]}
      </svg>
      <img
        className="scene__photo"
        src={`${base}photos/${name}.jpg`}
        alt={label}
        loading="lazy"
        style={{ objectPosition: focus, objectFit: fit, backgroundColor: bg }}
        onError={(e) => {
          e.currentTarget.style.display = 'none'
        }}
      />
    </div>
  )
}
