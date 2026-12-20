interface JugnuMascotProps {
  className?: string;
  animateWave?: boolean;
}

/**
 * Handcrafted inline SVG Jugnu (glowing smiling baby firefly) mascot.
 * Loads in 0ms with zero external image links — never disappears!
 */
export function JugnuMascotSvg({ className = 'h-full w-full', animateWave = false }: JugnuMascotProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      className={className}
      role="img"
      aria-label="Smiling glowing Jugnu firefly mascot waving hello"
    >
      <defs>
        <radialGradient id="jugnuHalo" cx="50%" cy="54%" r="46%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#FDE047" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="jugnuTummy" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="55%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>
        <linearGradient id="jugnuHead" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
        <linearGradient id="jugnuWing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.72" />
        </linearGradient>
      </defs>

      {/* Soft warm lantern glow behind Jugnu */}
      <circle cx="90" cy="96" r="76" fill="url(#jugnuHalo)" />

      {/* Sparkling left & right wings */}
      <g>
        <ellipse
          cx="46"
          cy="90"
          rx="34"
          ry="18"
          transform="rotate(-24 46 90)"
          fill="url(#jugnuWing)"
          stroke="#38BDF8"
          strokeWidth="3"
        />
        <ellipse
          cx="52"
          cy="112"
          rx="23"
          ry="12"
          transform="rotate(14 52 112)"
          fill="url(#jugnuWing)"
          stroke="#38BDF8"
          strokeWidth="2.5"
        />
        <ellipse
          cx="134"
          cy="90"
          rx="34"
          ry="18"
          transform="rotate(24 134 90)"
          fill="url(#jugnuWing)"
          stroke="#38BDF8"
          strokeWidth="3"
        />
        <ellipse
          cx="128"
          cy="112"
          rx="23"
          ry="12"
          transform="rotate(-14 128 112)"
          fill="url(#jugnuWing)"
          stroke="#38BDF8"
          strokeWidth="2.5"
        />
        {/* Tiny wing sparkles */}
        <circle cx="34" cy="84" r="2.6" fill="#FFFFFF" />
        <circle cx="146" cy="84" r="2.6" fill="#FFFFFF" />
        <circle cx="48" cy="112" r="2" fill="#FEF08A" />
        <circle cx="132" cy="112" r="2" fill="#FEF08A" />
      </g>

      {/* Cute little feet */}
      <ellipse cx="78" cy="147" rx="8" ry="11" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
      <ellipse cx="102" cy="147" rx="8" ry="11" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />

      {/* Glowing tummy body */}
      <ellipse
        cx="90"
        cy="116"
        rx="28"
        ry="31"
        fill="url(#jugnuTummy)"
        stroke="#92400E"
        strokeWidth="3.5"
      />
      {/* Gentle tummy stripes */}
      <path d="M65 110 Q90 119 115 110" fill="none" stroke="#D97706" strokeWidth="2.6" strokeLinecap="round" opacity="0.6" />
      <path d="M64 124 Q90 134 116 124" fill="none" stroke="#D97706" strokeWidth="2.6" strokeLinecap="round" opacity="0.6" />

      {/* Waving Left Arm (child's right side) */}
      <g className={animateWave ? 'animate-arm-wave' : ''} style={{ transformOrigin: '64px 104px' }}>
        <path
          d="M65 104 Q48 96 42 78"
          fill="none"
          stroke="#92400E"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M65 104 Q48 96 42 78"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <circle cx="41" cy="76" r="8" fill="#FDE68A" stroke="#92400E" strokeWidth="3" />
      </g>

      {/* Resting Happy Right Arm */}
      <g>
        <path
          d="M115 104 Q128 112 134 122"
          fill="none"
          stroke="#92400E"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M115 104 Q128 112 134 122"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="135" cy="123" r="6.8" fill="#FDE68A" stroke="#92400E" strokeWidth="2.8" />
      </g>

      {/* Glowing cute antennae */}
      <path d="M74 44 Q64 24 54 22" fill="none" stroke="#92400E" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M106 44 Q116 24 126 22" fill="none" stroke="#92400E" strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="53" cy="21" r="8" fill="#FEF08A" stroke="#D97706" strokeWidth="2.6" />
      <circle cx="127" cy="21" r="8" fill="#FEF08A" stroke="#D97706" strokeWidth="2.6" />
      <circle cx="51" cy="19" r="3" fill="#FFFFFF" />
      <circle cx="125" cy="19" r="3" fill="#FFFFFF" />

      {/* Big cute round head */}
      <ellipse
        cx="90"
        cy="69"
        rx="36"
        ry="31"
        fill="url(#jugnuHead)"
        stroke="#92400E"
        strokeWidth="3.5"
      />
      {/* Gentle brow tuft */}
      <path d="M74 44 Q90 54 106 44" fill="#F59E0B" opacity="0.55" />

      {/* Sparkling big eyes */}
      <ellipse cx="75" cy="68" rx="9" ry="10.5" fill="#451A03" />
      <circle cx="72" cy="64" r="3.6" fill="#FFFFFF" />
      <circle cx="78" cy="72" r="1.8" fill="#FEF08A" />

      <ellipse cx="105" cy="68" rx="9" ry="10.5" fill="#451A03" />
      <circle cx="102" cy="64" r="3.6" fill="#FFFFFF" />
      <circle cx="108" cy="72" r="1.8" fill="#FEF08A" />

      {/* Cute rosy cheeks */}
      <ellipse cx="63" cy="78" rx="7" ry="4.5" fill="#FB7185" opacity="0.65" />
      <ellipse cx="117" cy="78" rx="7" ry="4.5" fill="#FB7185" opacity="0.65" />

      {/* Tiny cute button nose */}
      <ellipse cx="90" cy="74" rx="3" ry="2.2" fill="#D97706" />

      {/* Big joyful open smile */}
      <path
        d="M78 81 Q90 95 102 81 Z"
        fill="#BE123C"
        stroke="#78350F"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M84 87 Q90 92 96 87 Q90 83 84 87 Z" fill="#FDA4AF" />

      {/* Twinkling sparkles around Jugnu */}
      <path d="M24 54 L27 61 L34 64 L27 67 L24 74 L21 67 L14 64 L21 61 Z" fill="#FEF08A" />
      <path d="M156 50 L158.5 56 L165 58.5 L158.5 61 L156 67 L153.5 61 L147 58.5 L153.5 56 Z" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Pure CSS + inline SVG panoramic storybook banner:
 * Blue sky, warm sun, rainbow, fluffy clouds, rolling green hills,
 * cute houses, trees, and colorful flowers. Zero external network links!
 */
export function JugnuHeroSceneSvg() {
  return (
    <svg
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full block"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bannerSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="52%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="hillFar" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="100%" stopColor="#4ADE80" />
        </linearGradient>
        <linearGradient id="hillMid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#22C55E" />
        </linearGradient>
        <linearGradient id="hillNear" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="1" />
          <stop offset="55%" stopColor="#FDE047" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect width="1200" height="420" fill="url(#bannerSky)" />

      {/* Warm Smiling Corner Sun */}
      <circle cx="110" cy="86" r="88" fill="url(#sunGlow)" />
      <circle cx="110" cy="86" r="42" fill="#FDE047" stroke="#FACC15" strokeWidth="4" />

      {/* Vibrant 6-Band Rainbow Arch right across the sky */}
      <g fill="none" strokeLinecap="round">
        <path d="M180 355 A420 270 0 0 1 1020 355" stroke="#FB7185" strokeWidth="20" opacity="0.92" />
        <path d="M200 355 A400 250 0 0 1 1000 355" stroke="#FB923C" strokeWidth="20" opacity="0.92" />
        <path d="M220 355 A380 230 0 0 1 980 355" stroke="#FACC15" strokeWidth="20" opacity="0.92" />
        <path d="M240 355 A360 210 0 0 1 960 355" stroke="#4ADE80" strokeWidth="20" opacity="0.92" />
        <path d="M260 355 A340 190 0 0 1 940 355" stroke="#38BDF8" strokeWidth="20" opacity="0.92" />
        <path d="M280 355 A320 170 0 0 1 920 355" stroke="#A78BFA" strokeWidth="20" opacity="0.92" />
      </g>

      {/* Fluffy White Clouds */}
      <g fill="#FFFFFF" opacity="0.96">
        {/* Left cloud */}
        <path d="M168 158 H292 C310 158 322 146 322 132 C322 118 310 106 294 106 C286 84 264 74 242 82 C226 70 198 76 190 98 C170 98 152 112 152 130 C152 146 158 158 168 158 Z" />
        {/* Right cloud */}
        <path d="M896 142 H1038 C1058 142 1072 128 1072 112 C1072 96 1058 84 1040 84 C1032 60 1006 48 982 58 C966 44 934 52 924 76 C902 76 882 92 882 112 C882 128 888 142 896 142 Z" />
        {/* Soft lower mist clouds at rainbow feet */}
        <path d="M100 326 H256 C272 326 284 316 284 302 C284 290 272 278 258 278 C252 258 232 248 212 256 C198 244 174 250 166 270 C148 270 132 282 132 298 C114 300 100 312 100 326 Z" opacity="0.88" />
        <path d="M940 322 H1110 C1126 322 1140 310 1140 296 C1140 282 1126 272 1110 272 C1102 252 1082 242 1062 250 C1046 238 1020 244 1012 264 C994 264 978 276 978 292 C958 294 940 306 940 322 Z" opacity="0.88" />
        {/* Tiny center-high cloud */}
        <path d="M1070 198 H1156 C1168 198 1176 190 1176 180 C1176 170 1168 162 1156 162 C1150 148 1134 142 1120 148 C1110 140 1094 144 1088 158 C1074 158 1062 168 1062 180 C1062 190 1066 198 1070 198 Z" opacity="0.85" />
      </g>

      {/* Rolling Far Green Hills */}
      <path d="M0 320 Q220 240 480 305 Q740 238 1000 302 Q1120 272 1200 298 V420 H0 Z" fill="url(#hillFar)" />

      {/* Cute Trees on Far Hills */}
      <g>
        {/* Left trees */}
        <rect x="74" y="256" width="12" height="38" rx="4" fill="#92400E" />
        <circle cx="80" cy="242" r="28" fill="#15803D" />
        <circle cx="64" cy="252" r="18" fill="#22C55E" />
        <circle cx="96" cy="252" r="18" fill="#16A34A" />
        <circle cx="72" cy="236" r="4.5" fill="#FB7185" />
        <circle cx="88" cy="246" r="4" fill="#FDE047" />

        <rect x="292" y="266" width="10" height="30" rx="4" fill="#92400E" />
        <circle cx="297" cy="254" r="22" fill="#16A34A" />
        <circle cx="284" cy="260" r="14" fill="#4ADE80" />

        {/* Right trees */}
        <rect x="1102" y="254" width="12" height="40" rx="4" fill="#92400E" />
        <circle cx="1108" cy="240" r="29" fill="#15803D" />
        <circle cx="1092" cy="250" r="19" fill="#22C55E" />
        <circle cx="1124" cy="250" r="18" fill="#16A34A" />
        <circle cx="1100" cy="234" r="4.5" fill="#FDE047" />
        <circle cx="1116" cy="246" r="4.5" fill="#F472B6" />

        <rect x="892" y="266" width="10" height="30" rx="4" fill="#92400E" />
        <circle cx="897" cy="254" r="21" fill="#16A34A" />
        <circle cx="908" cy="260" r="14" fill="#4ADE80" />
      </g>

      {/* Cute Storybook Houses (Left & Right Cottages) */}
      {/* Left sunny cottage */}
      <g transform="translate(152, 248)">
        <rect x="66" y="4" width="14" height="24" rx="2" fill="#F87171" stroke="#991B1B" strokeWidth="2.5" />
        <rect x="8" y="34" width="84" height="58" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
        <polygon points="0,38 50,4 100,38" fill="#F43F5E" stroke="#9F1239" strokeWidth="3" strokeLinejoin="round" />
        <rect x="38" y="54" width="24" height="38" rx="12" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2.5" />
        <circle cx="55" cy="74" r="2.6" fill="#FDE047" />
        <rect x="16" y="48" width="16" height="16" rx="4" fill="#7DD3FC" stroke="#0369A1" strokeWidth="2.2" />
        <rect x="68" y="48" width="16" height="16" rx="4" fill="#7DD3FC" stroke="#0369A1" strokeWidth="2.2" />
      </g>

      {/* Right cheerful cottage */}
      <g transform="translate(950, 246)">
        <rect x="18" y="4" width="14" height="24" rx="2" fill="#60A5FA" stroke="#1E40AF" strokeWidth="2.5" />
        <rect x="8" y="34" width="84" height="58" rx="6" fill="#FCE7F3" stroke="#DB2777" strokeWidth="3" />
        <polygon points="0,38 50,4 100,38" fill="#3B82F6" stroke="#1E40AF" strokeWidth="3" strokeLinejoin="round" />
        <rect x="38" y="54" width="24" height="38" rx="12" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
        <circle cx="55" cy="74" r="2.6" fill="#FEF08A" />
        <rect x="16" y="48" width="16" height="16" rx="4" fill="#FEF08A" stroke="#B45309" strokeWidth="2.2" />
        <rect x="68" y="48" width="16" height="16" rx="4" fill="#FEF08A" stroke="#B45309" strokeWidth="2.2" />
      </g>

      {/* Midground Rolling Green Hill */}
      <path d="M0 352 Q280 288 600 342 Q920 288 1200 348 V420 H0 Z" fill="url(#hillMid)" />

      {/* Winding golden meadow path */}
      <path d="M560 420 Q590 380 600 344 Q612 380 648 420 Z" fill="#FDE68A" opacity="0.65" />

      {/* Foreground Lush Green Meadow */}
      <path d="M0 378 Q300 338 600 372 Q900 338 1200 376 V420 H0 Z" fill="url(#hillNear)" />

      {/* Colorful Blooming Meadow Flowers */}
      {[
        { x: 64, y: 374, c: '#F43F5E' },
        { x: 118, y: 386, c: '#FFFFFF' },
        { x: 196, y: 368, c: '#FACC15' },
        { x: 254, y: 392, c: '#A78BFA' },
        { x: 334, y: 378, c: '#FB923C' },
        { x: 408, y: 394, c: '#F472B6' },
        { x: 486, y: 382, c: '#FFFFFF' },
        { x: 716, y: 382, c: '#FACC15' },
        { x: 794, y: 394, c: '#F43F5E' },
        { x: 868, y: 376, c: '#FFFFFF' },
        { x: 944, y: 390, c: '#A78BFA' },
        { x: 1022, y: 370, c: '#F472B6' },
        { x: 1094, y: 388, c: '#FB923C' },
        { x: 1152, y: 374, c: '#FACC15' },
      ].map((f, i) => (
        <g key={i} transform={`translate(${f.x}, ${f.y})`}>
          <line x1="0" y1="2" x2="0" y2="20" stroke="#15803D" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="0" cy="-7" r="6" fill={f.c} />
          <circle cx="7" cy="0" r="6" fill={f.c} />
          <circle cx="0" cy="7" r="6" fill={f.c} />
          <circle cx="-7" cy="0" r="6" fill={f.c} />
          <circle cx="0" cy="0" r="4.5" fill="#FDE047" />
        </g>
      ))}
    </svg>
  );
}
