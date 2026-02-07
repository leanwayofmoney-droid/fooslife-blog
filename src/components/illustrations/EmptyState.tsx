export default function EmptyState({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 240"
      className={`illustration empty-state ${className}`}
      aria-hidden="true"
      role="presentation"
    >
      {/* Table surface */}
      <rect x="40" y="80" width="240" height="120" rx="6" fill="#1B5E20" opacity="0.6" />
      <rect x="48" y="88" width="224" height="104" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.15" />

      {/* Field lines - faint */}
      <line x1="160" y1="88" x2="160" y2="192" stroke="#FFFFFF" strokeWidth="1" opacity="0.1" />
      <circle cx="160" cy="140" r="25" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.1" />

      {/* Goals */}
      <rect x="48" y="120" width="5" height="40" rx="1" fill="#FFFFFF" opacity="0.15" />
      <rect x="267" y="120" width="5" height="40" rx="1" fill="#FFFFFF" opacity="0.15" />

      {/* Single lonely ball - center */}
      <circle cx="160" cy="140" r="8" fill="#FFFFFF" opacity="0.7" />
      <circle cx="160" cy="140" r="8" fill="none" stroke="#E0E0E0" strokeWidth="0.5" />
      {/* Ball texture */}
      <circle cx="160" cy="140" r="6" fill="none" stroke="#E0E0E0" strokeWidth="0.3" opacity="0.5" />
      <line x1="154" y1="140" x2="166" y2="140" stroke="#E0E0E0" strokeWidth="0.3" opacity="0.4" />
      <line x1="160" y1="134" x2="160" y2="146" stroke="#E0E0E0" strokeWidth="0.3" opacity="0.4" />

      {/* Empty rod positions - no players */}
      {[100, 130, 190, 220].map((x) => (
        <g key={x}>
          <rect x={x - 1} y="70" width="2" height="180" rx="1" fill="#C0C0C0" opacity="0.2" />
          {/* Empty mount spots */}
          <circle cx={x} cy="120" r="3" fill="none" stroke="#C0C0C0" strokeWidth="1" opacity="0.15" strokeDasharray="2 2" />
          <circle cx={x} cy="160" r="3" fill="none" stroke="#C0C0C0" strokeWidth="1" opacity="0.15" strokeDasharray="2 2" />
        </g>
      ))}

      {/* Subtle shadow under ball */}
      <ellipse cx="160" cy="150" rx="10" ry="3" fill="#000000" opacity="0.1" />

      {/* Dust motes / atmosphere */}
      <circle cx="90" cy="60" r="1.5" fill="#FFD600" opacity="0.15" />
      <circle cx="230" cy="50" r="1" fill="#FFD600" opacity="0.1" />
      <circle cx="260" cy="70" r="1.5" fill="#FFD600" opacity="0.12" />

      {/* Question mark - subtle */}
      <text
        x="160"
        y="45"
        textAnchor="middle"
        fontSize="24"
        fontWeight="300"
        fill="#FFFFFF"
        opacity="0.15"
        fontFamily="'Oswald', sans-serif"
      >
        ?
      </text>
    </svg>
  );
}
