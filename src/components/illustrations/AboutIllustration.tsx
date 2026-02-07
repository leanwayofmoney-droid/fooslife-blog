export default function AboutIllustration({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 480 320"
      className={`illustration about-illustration ${className}`}
      aria-hidden="true"
      role="presentation"
    >
      {/* Background */}
      <rect x="80" y="180" width="320" height="20" rx="4" fill="#1B5E20" opacity="0.15" />

      {/* Table - side view */}
      <rect x="100" y="140" width="280" height="8" rx="2" fill="#1B5E20" />
      <rect x="100" y="140" width="280" height="4" rx="2" fill="#1B8A2A" />
      {/* Table legs */}
      <rect x="115" y="148" width="8" height="50" rx="2" fill="#5D4037" />
      <rect x="357" y="148" width="8" height="50" rx="2" fill="#5D4037" />

      {/* Rod across table */}
      <rect x="90" y="130" width="300" height="3" rx="1.5" fill="#C0C0C0" />

      {/* Person 1 - left side of table */}
      <g transform="translate(130, 40)">
        {/* Head */}
        <circle cx="25" cy="20" r="14" fill="#FFD600" />
        {/* Body */}
        <rect x="14" y="34" width="22" height="35" rx="4" fill="#1B8A2A" />
        {/* Arms - reaching to table */}
        <rect x="0" y="40" width="14" height="6" rx="3" fill="#FFD600" />
        <rect x="36" y="40" width="14" height="6" rx="3" fill="#FFD600" />
        {/* Hands on rod handles */}
        <circle cx="48" cy="50" r="5" fill="#FFD600" />
        {/* Legs */}
        <rect x="16" y="69" width="8" height="25" rx="3" fill="#263238" />
        <rect x="26" y="69" width="8" height="25" rx="3" fill="#263238" />
      </g>

      {/* Person 2 - right side of table */}
      <g transform="translate(290, 40)">
        <circle cx="25" cy="20" r="14" fill="#FFD600" />
        <rect x="14" y="34" width="22" height="35" rx="4" fill="#E53935" />
        <rect x="0" y="40" width="14" height="6" rx="3" fill="#FFD600" />
        <rect x="36" y="40" width="14" height="6" rx="3" fill="#FFD600" />
        <circle cx="2" cy="50" r="5" fill="#FFD600" />
        <rect x="16" y="69" width="8" height="25" rx="3" fill="#263238" />
        <rect x="26" y="69" width="8" height="25" rx="3" fill="#263238" />
      </g>

      {/* Person 3 - watching from behind */}
      <g transform="translate(215, 55)">
        <circle cx="20" cy="15" r="12" fill="#FFD600" />
        <rect x="10" y="27" width="20" height="30" rx="4" fill="#1565C0" />
        <rect x="12" y="57" width="7" height="22" rx="3" fill="#263238" />
        <rect x="21" y="57" width="7" height="22" rx="3" fill="#263238" />
      </g>

      {/* Excitement indicators */}
      {/* Speech/cheer marks */}
      <text x="180" y="42" fontSize="16" fill="#FFD600" opacity="0.6">!</text>
      <text x="330" y="42" fontSize="16" fill="#E53935" opacity="0.6">!</text>

      {/* Energy lines around person 3 */}
      <line x1="225" y1="55" x2="220" y2="45" stroke="#FFD600" strokeWidth="1.5" opacity="0.4" />
      <line x1="235" y1="52" x2="235" y2="42" stroke="#FFD600" strokeWidth="1.5" opacity="0.4" />
      <line x1="245" y1="55" x2="250" y2="45" stroke="#FFD600" strokeWidth="1.5" opacity="0.4" />

      {/* Community elements - hearts/stars scattered */}
      <polygon points="80,60 83,68 92,68 85,73 88,82 80,77 72,82 75,73 68,68 77,68" fill="#FFD600" opacity="0.2" />
      <polygon points="400,80 402,85 407,85 403,88 405,93 400,90 395,93 397,88 393,85 398,85" fill="#FFD600" opacity="0.2" />

      {/* Ground/floor */}
      <rect x="60" y="200" width="360" height="2" rx="1" fill="#1B5E20" opacity="0.1" />

      {/* "Community" feeling - dotted connection lines */}
      <path
        d="M155,55 Q240,20 315,55"
        fill="none"
        stroke="#FFD600"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.25"
      />
    </svg>
  );
}
