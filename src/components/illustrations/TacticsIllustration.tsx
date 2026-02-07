export default function TacticsIllustration({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 480 320"
      className={`illustration tactics-illustration ${className}`}
      aria-hidden="true"
      role="presentation"
    >
      {/* Top-down table view */}
      <rect x="40" y="20" width="400" height="280" rx="6" fill="#1B5E20" />
      <rect x="48" y="28" width="384" height="264" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.3" />

      {/* Center line and circle */}
      <line x1="240" y1="28" x2="240" y2="292" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.3" />
      <circle cx="240" cy="160" r="35" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.3" />
      <circle cx="240" cy="160" r="3" fill="#FFFFFF" opacity="0.3" />

      {/* Goal areas */}
      <rect x="48" y="110" width="40" height="100" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.25" />
      <rect x="392" y="110" width="40" height="100" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.25" />

      {/* Player positions - team (yellow dots) */}
      {/* Goalie */}
      <circle cx="80" cy="160" r="8" fill="#FFD600" />
      <text x="80" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1B5E20">G</text>

      {/* Defense */}
      <circle cx="140" cy="120" r="8" fill="#FFD600" />
      <text x="140" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1B5E20">D</text>
      <circle cx="140" cy="200" r="8" fill="#FFD600" />
      <text x="140" y="204" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1B5E20">D</text>

      {/* Midfield - 5 bar */}
      <circle cx="210" cy="80" r="8" fill="#FFD600" />
      <circle cx="210" cy="120" r="8" fill="#FFD600" />
      <circle cx="210" cy="160" r="8" fill="#FFD600" />
      <circle cx="210" cy="200" r="8" fill="#FFD600" />
      <circle cx="210" cy="240" r="8" fill="#FFD600" />

      {/* Attack - 3 bar */}
      <circle cx="300" cy="110" r="8" fill="#FFD600" />
      <circle cx="300" cy="160" r="8" fill="#FFD600" />
      <circle cx="300" cy="210" r="8" fill="#FFD600" />

      {/* Passing arrows - playbook style */}
      <defs>
        <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#FFFFFF" opacity="0.8" />
        </marker>
        <marker id="arrowheadAccent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#FFD600" />
        </marker>
      </defs>

      {/* Pass from defense to midfield */}
      <path
        d="M148,120 Q175,100 202,120"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeDasharray="6 3"
        opacity="0.6"
        markerEnd="url(#arrowhead)"
      />

      {/* Pass across midfield */}
      <path
        d="M218,160 Q255,140 292,160"
        fill="none"
        stroke="#FFD600"
        strokeWidth="2.5"
        markerEnd="url(#arrowheadAccent)"
      />

      {/* Shot on goal */}
      <path
        d="M308,160 L390,145"
        fill="none"
        stroke="#FFD600"
        strokeWidth="3"
        markerEnd="url(#arrowheadAccent)"
      />

      {/* Alternative pass - curved */}
      <path
        d="M218,200 Q260,230 292,210"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        opacity="0.5"
        markerEnd="url(#arrowhead)"
      />

      {/* Ball position */}
      <circle cx="210" cy="160" r="4" fill="#FFFFFF" />

      {/* Play number label */}
      <rect x="360" y="30" width="60" height="24" rx="4" fill="#FFD600" />
      <text x="390" y="47" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1B5E20">PLAY 1</text>

      {/* Annotation lines */}
      <line x1="300" y1="110" x2="340" y2="65" stroke="#FFFFFF" strokeWidth="1" opacity="0.3" />
      <text x="345" y="65" fontSize="9" fill="#FFFFFF" opacity="0.5">pull shot</text>

      <line x1="300" y1="210" x2="340" y2="255" stroke="#FFFFFF" strokeWidth="1" opacity="0.3" />
      <text x="345" y="258" fontSize="9" fill="#FFFFFF" opacity="0.5">snake option</text>
    </svg>
  );
}
