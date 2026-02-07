export default function MatchesIllustration({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 480 320"
      className={`illustration matches-illustration ${className}`}
      aria-hidden="true"
      role="presentation"
    >
      {/* Background accents */}
      <polygon points="0,0 240,160 0,320" fill="#1B8A2A" opacity="0.08" />
      <polygon points="480,0 240,160 480,320" fill="#E53935" opacity="0.08" />

      {/* Left shield - Team A */}
      <g transform="translate(60, 60)">
        <path
          d="M70 0L0 25v50c0 35 28 55 70 65 42-10 70-30 70-65V25L70 0z"
          fill="#1B5E20"
          stroke="#FFD600"
          strokeWidth="2"
        />
        <path
          d="M70 8L8 30v42c0 30 24 48 62 57 38-9 62-27 62-57V30L70 8z"
          fill="#1B8A2A"
        />
        {/* Player figure */}
        <circle cx="70" cy="42" r="10" fill="#FFD600" />
        <rect x="63" y="52" width="14" height="22" rx="2" fill="#FFD600" />
        <rect x="63" y="74" width="5" height="14" rx="2" fill="#FFD600" />
        <rect x="72" y="74" width="5" height="14" rx="2" fill="#FFD600" />
        {/* Rod through player */}
        <rect x="30" y="60" width="80" height="3" rx="1.5" fill="#C0C0C0" />
      </g>

      {/* VS badge */}
      <g transform="translate(210, 110)">
        <rect x="0" y="0" width="60" height="60" rx="30" fill="#FFD600" />
        <text
          x="30"
          y="40"
          textAnchor="middle"
          fontSize="24"
          fontWeight="900"
          fontFamily="'Oswald', 'Arial Black', sans-serif"
          fill="#1B5E20"
        >
          VS
        </text>
      </g>

      {/* Right shield - Team B */}
      <g transform="translate(280, 60)">
        <path
          d="M70 0L0 25v50c0 35 28 55 70 65 42-10 70-30 70-65V25L70 0z"
          fill="#B71C1C"
          stroke="#FFD600"
          strokeWidth="2"
        />
        <path
          d="M70 8L8 30v42c0 30 24 48 62 57 38-9 62-27 62-57V30L70 8z"
          fill="#E53935"
        />
        {/* Player figure */}
        <circle cx="70" cy="42" r="10" fill="#FFFFFF" />
        <rect x="63" y="52" width="14" height="22" rx="2" fill="#FFFFFF" />
        <rect x="63" y="74" width="5" height="14" rx="2" fill="#FFFFFF" />
        <rect x="72" y="74" width="5" height="14" rx="2" fill="#FFFFFF" />
        {/* Rod through player */}
        <rect x="30" y="60" width="80" height="3" rx="1.5" fill="#C0C0C0" />
      </g>

      {/* Score display */}
      <g transform="translate(160, 240)">
        <rect x="0" y="0" width="160" height="40" rx="6" fill="#1B5E20" />
        <text x="40" y="29" textAnchor="middle" fontSize="22" fontWeight="700" fill="#FFD600" fontFamily="'Oswald', sans-serif">3</text>
        <text x="80" y="28" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF" opacity="0.6">—</text>
        <text x="120" y="29" textAnchor="middle" fontSize="22" fontWeight="700" fill="#E53935" fontFamily="'Oswald', sans-serif">2</text>
      </g>

      {/* Lightning bolts / energy */}
      <polygon points="195,90 205,115 198,115 208,145 192,112 200,112" fill="#FFD600" opacity="0.3" />
      <polygon points="285,90 275,115 282,115 272,145 288,112 280,112" fill="#FFD600" opacity="0.3" />

      {/* Decorative stars */}
      <polygon points="240,30 243,38 252,38 245,43 248,52 240,47 232,52 235,43 228,38 237,38" fill="#FFD600" opacity="0.4" />
      <circle cx="240" cy="295" r="3" fill="#FFD600" opacity="0.3" />
      <circle cx="230" cy="300" r="2" fill="#FFD600" opacity="0.2" />
      <circle cx="250" cy="300" r="2" fill="#FFD600" opacity="0.2" />
    </svg>
  );
}
