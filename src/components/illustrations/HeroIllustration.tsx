export default function HeroIllustration({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 480 360"
      className={`illustration hero-illustration ${className}`}
      aria-hidden="true"
      role="presentation"
    >
      {/* Background geometric shapes */}
      <rect x="0" y="0" width="480" height="360" fill="none" />
      <polygon points="420,20 480,0 480,80" fill="#1B8A2A" opacity="0.15" />
      <polygon points="0,280 60,360 0,360" fill="#FFD600" opacity="0.1" />
      <rect x="380" y="300" width="100" height="60" fill="#1B5E20" opacity="0.1" rx="4" />

      {/* Table surface */}
      <rect x="40" y="140" width="400" height="160" rx="8" fill="#1B5E20" />
      <rect x="40" y="140" width="400" height="160" rx="8" fill="url(#fieldPattern)" />
      {/* Field lines */}
      <line x1="240" y1="140" x2="240" y2="300" stroke="#FFFFFF" strokeWidth="2" opacity="0.3" />
      <circle cx="240" cy="220" r="40" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.3" />
      {/* Goals */}
      <rect x="40" y="190" width="8" height="60" rx="2" fill="#FFFFFF" opacity="0.4" />
      <rect x="432" y="190" width="8" height="60" rx="2" fill="#FFFFFF" opacity="0.4" />

      {/* Rods */}
      {[100, 170, 240, 310, 380].map((x) => (
        <g key={`rod-${x}`}>
          <rect x={x - 1.5} y="120" width="3" height="200" rx="1.5" fill="#C0C0C0" />
          <rect x={x - 0.5} y="120" width="1" height="200" rx="0.5" fill="#E0E0E0" opacity="0.4" />
        </g>
      ))}

      {/* Team A players (green) */}
      {[100, 170].map((x, i) =>
        [185, 220, 255].slice(0, i === 0 ? 1 : 3).map((y, j) => (
          <g key={`a-${i}-${j}`}>
            <rect x={x - 6} y={y - 12} width="12" height="24" rx="2" fill="#FFD600" />
            <circle cx={x} cy={y - 17} r="5" fill="#FFD600" />
          </g>
        ))
      )}

      {/* Team B players (red) */}
      {[310, 380].map((x, i) =>
        [185, 220, 255].slice(0, i === 1 ? 1 : 3).map((y, j) => (
          <g key={`b-${i}-${j}`}>
            <rect x={x - 6} y={y - 12} width="12" height="24" rx="2" fill="#E53935" />
            <circle cx={x} cy={y - 17} r="5" fill="#E53935" />
          </g>
        ))
      )}

      {/* Ball with motion trail */}
      <g>
        <circle cx="195" cy="225" r="3" fill="#FFFFFF" opacity="0.2" />
        <circle cx="205" cy="223" r="3.5" fill="#FFFFFF" opacity="0.3" />
        <circle cx="216" cy="221" r="4" fill="#FFFFFF" opacity="0.5" />
        <circle cx="228" cy="220" r="5" fill="#FFFFFF" />
        <circle cx="228" cy="220" r="5" fill="none" stroke="#E0E0E0" strokeWidth="0.5" />
      </g>

      {/* Speed lines */}
      <line x1="190" y1="218" x2="210" y2="219" stroke="#FFFFFF" strokeWidth="1" opacity="0.4" />
      <line x1="192" y1="224" x2="215" y2="222" stroke="#FFFFFF" strokeWidth="1" opacity="0.3" />

      {/* Geometric accents */}
      <rect x="20" y="40" width="60" height="4" rx="2" fill="#FFD600" opacity="0.6" />
      <rect x="20" y="52" width="35" height="4" rx="2" fill="#1B8A2A" opacity="0.4" />
      <circle cx="450" cy="120" r="20" fill="none" stroke="#FFD600" strokeWidth="2" opacity="0.2" />
      <circle cx="450" cy="120" r="12" fill="none" stroke="#FFD600" strokeWidth="1" opacity="0.15" />

      {/* Stars / sparkles */}
      <polygon points="60,100 63,108 72,108 65,113 68,122 60,117 52,122 55,113 48,108 57,108" fill="#FFD600" opacity="0.3" />
      <polygon points="420,50 422,55 427,55 423,58 425,63 420,60 415,63 417,58 413,55 418,55" fill="#FFD600" opacity="0.25" />

      <defs>
        <pattern id="fieldPattern" patternUnits="userSpaceOnUse" width="20" height="20">
          <rect width="20" height="20" fill="none" />
          <circle cx="10" cy="10" r="0.5" fill="#FFFFFF" opacity="0.05" />
        </pattern>
      </defs>
    </svg>
  );
}
