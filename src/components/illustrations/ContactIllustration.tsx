export default function ContactIllustration({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 300"
      className={`illustration contact-illustration ${className}`}
      aria-hidden="true"
      role="presentation"
    >
      {/* Background accents */}
      <circle cx="320" cy="60" r="40" fill="#1B8A2A" opacity="0.08" />
      <circle cx="80" cy="250" r="30" fill="#FFD600" opacity="0.08" />

      {/* Player figure - centered */}
      <g transform="translate(150, 80)">
        {/* Rod */}
        <rect x="-20" y="55" width="140" height="3" rx="1.5" fill="#C0C0C0" />
        <rect x="-20" y="55.5" width="140" height="1" rx="0.5" fill="#E0E0E0" opacity="0.5" />

        {/* Head */}
        <circle cx="50" cy="25" r="18" fill="#FFD600" />
        {/* Eyes - friendly */}
        <circle cx="43" cy="22" r="2" fill="#1B5E20" />
        <circle cx="57" cy="22" r="2" fill="#1B5E20" />
        {/* Smile */}
        <path d="M42,30 Q50,37 58,30" fill="none" stroke="#1B5E20" strokeWidth="1.5" strokeLinecap="round" />

        {/* Body */}
        <rect x="36" y="43" width="28" height="38" rx="4" fill="#1B8A2A" />
        {/* Number on jersey */}
        <text x="50" y="68" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFD600">10</text>

        {/* Arms */}
        <rect x="16" y="48" width="20" height="6" rx="3" fill="#FFD600" />
        <rect x="64" y="45" width="20" height="6" rx="3" fill="#FFD600" transform="rotate(-20 74 48)" />

        {/* Legs */}
        <rect x="38" y="81" width="10" height="24" rx="4" fill="#263238" />
        <rect x="52" y="81" width="10" height="24" rx="4" fill="#263238" />
        {/* Feet */}
        <rect x="36" y="103" width="14" height="6" rx="3" fill="#263238" />
        <rect x="50" y="103" width="14" height="6" rx="3" fill="#263238" />
      </g>

      {/* Speech bubble */}
      <g transform="translate(240, 40)">
        <rect x="0" y="0" width="130" height="80" rx="12" fill="#FFFFFF" />
        <polygon points="0,50 -15,65 10,60" fill="#FFFFFF" />
        {/* Message lines */}
        <rect x="16" y="18" width="70" height="4" rx="2" fill="#1B8A2A" opacity="0.3" />
        <rect x="16" y="30" width="98" height="4" rx="2" fill="#1B8A2A" opacity="0.2" />
        <rect x="16" y="42" width="85" height="4" rx="2" fill="#1B8A2A" opacity="0.2" />
        <rect x="16" y="54" width="50" height="4" rx="2" fill="#1B8A2A" opacity="0.15" />
        {/* Send icon */}
        <polygon points="106,52 118,58 106,64" fill="#FFD600" />
      </g>

      {/* Envelope icon - bottom left */}
      <g transform="translate(40, 160)">
        <rect x="0" y="10" width="60" height="40" rx="4" fill="#1B5E20" opacity="0.15" />
        <polyline points="0,12 30,35 60,12" fill="none" stroke="#1B8A2A" strokeWidth="2" opacity="0.3" />
      </g>

      {/* Decorative dots */}
      {[
        [320, 180], [335, 190], [350, 175], [340, 200],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={2 + (i % 2)} fill="#FFD600" opacity={0.15 + i * 0.05} />
      ))}

      {/* Connection lines */}
      <path
        d="M100,230 Q200,210 300,230"
        fill="none"
        stroke="#1B8A2A"
        strokeWidth="1"
        strokeDasharray="6 4"
        opacity="0.15"
      />
    </svg>
  );
}
