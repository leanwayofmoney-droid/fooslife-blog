interface LogoProps {
  variant?: "full" | "mark" | "wordmark";
  className?: string;
  height?: number;
}

export default function Logo({
  variant = "full",
  className = "",
  height = 48,
}: LogoProps) {
  if (variant === "mark") {
    return <LogoMark className={className} size={height} />;
  }
  if (variant === "wordmark") {
    return <LogoWordmark className={className} height={height} />;
  }
  return <LogoFull className={className} height={height} />;
}

function LogoMark({ className, size }: { className: string; size: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`logo-mark ${className}`}
      aria-label="FoosLife"
      role="img"
    >
      {/* Shield shape */}
      <path
        d="M32 2L6 14v20c0 16 12 24 26 28 14-4 26-12 26-28V14L32 2z"
        fill="#1B5E20"
        stroke="#FFD600"
        strokeWidth="2"
      />
      {/* Inner shield */}
      <path
        d="M32 7L11 17v16c0 13 10 20 21 23 11-3 21-10 21-23V17L32 7z"
        fill="#1B8A2A"
      />
      {/* Rod - horizontal bar */}
      <rect x="8" y="28" width="48" height="3" rx="1.5" fill="#C0C0C0" />
      <rect x="8" y="28.5" width="48" height="1" rx="0.5" fill="#E0E0E0" opacity="0.5" />
      {/* Head */}
      <circle cx="32" cy="20" r="5" fill="#FFD600" />
      {/* Body */}
      <rect x="29" y="25" width="6" height="10" rx="1" fill="#FFD600" />
      {/* Legs */}
      <rect x="29" y="35" width="2.5" height="8" rx="1" fill="#FFD600" />
      <rect x="32.5" y="35" width="2.5" height="8" rx="1" fill="#FFD600" />
      {/* Arms */}
      <rect x="23" y="26" width="6" height="2.5" rx="1" fill="#FFD600" />
      <rect x="35" y="26" width="6" height="2.5" rx="1" fill="#FFD600" />
      {/* Ball */}
      <circle cx="20" cy="38" r="3.5" fill="#FFFFFF" opacity="0.9" />
      <circle cx="20" cy="38" r="3.5" fill="none" stroke="#E0E0E0" strokeWidth="0.5" />
      {/* Laurel left */}
      <path
        d="M14 44c-2-3-3-7-3-11M11 33c1 2 3 3 5 3M11 37c1 1 3 2 5 1M11 41c1 1 3 1 4 0"
        fill="none"
        stroke="#FFD600"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Laurel right */}
      <path
        d="M50 44c2-3 3-7 3-11M53 33c-1 2-3 3-5 3M53 37c-1 1-3 2-5 1M53 41c-1 1-3 1-4 0"
        fill="none"
        stroke="#FFD600"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Bottom banner */}
      <path
        d="M18 50L32 56L46 50L44 53L32 58L20 53Z"
        fill="#FFD600"
        opacity="0.8"
      />
    </svg>
  );
}

function LogoWordmark({
  className,
  height,
}: {
  className: string;
  height: number;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 180 36"
      height={height}
      className={`logo-wordmark ${className}`}
      aria-label="FoosLife"
      role="img"
      style={{ width: "auto" }}
    >
      <text
        x="0"
        y="29"
        fontFamily="'Oswald', 'Arial Black', sans-serif"
        fontWeight="700"
        fontSize="32"
        letterSpacing="3"
        fill="#FFFFFF"
      >
        FOOS
      </text>
      <text
        x="90"
        y="29"
        fontFamily="'Oswald', 'Arial Black', sans-serif"
        fontWeight="700"
        fontSize="32"
        letterSpacing="3"
        fill="#FFD600"
      >
        LIFE
      </text>
    </svg>
  );
}

function LogoFull({
  className,
  height,
}: {
  className: string;
  height: number;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 250 48"
      height={height}
      className={`logo-full ${className}`}
      aria-label="FoosLife"
      role="img"
      style={{ width: "auto" }}
    >
      {/* Shield mark - scaled down */}
      <g transform="translate(0, 0) scale(0.72)">
        <path
          d="M32 2L6 14v20c0 16 12 24 26 28 14-4 26-12 26-28V14L32 2z"
          fill="#1B5E20"
          stroke="#FFD600"
          strokeWidth="2"
        />
        <path
          d="M32 7L11 17v16c0 13 10 20 21 23 11-3 21-10 21-23V17L32 7z"
          fill="#1B8A2A"
        />
        <rect x="8" y="28" width="48" height="3" rx="1.5" fill="#C0C0C0" />
        <rect x="8" y="28.5" width="48" height="1" rx="0.5" fill="#E0E0E0" opacity="0.5" />
        <circle cx="32" cy="20" r="5" fill="#FFD600" />
        <rect x="29" y="25" width="6" height="10" rx="1" fill="#FFD600" />
        <rect x="29" y="35" width="2.5" height="8" rx="1" fill="#FFD600" />
        <rect x="32.5" y="35" width="2.5" height="8" rx="1" fill="#FFD600" />
        <rect x="23" y="26" width="6" height="2.5" rx="1" fill="#FFD600" />
        <rect x="35" y="26" width="6" height="2.5" rx="1" fill="#FFD600" />
        <circle cx="20" cy="38" r="3.5" fill="#FFFFFF" opacity="0.9" />
        <path
          d="M14 44c-2-3-3-7-3-11M11 33c1 2 3 3 5 3M11 37c1 1 3 2 5 1M11 41c1 1 3 1 4 0"
          fill="none" stroke="#FFD600" strokeWidth="1.2" strokeLinecap="round"
        />
        <path
          d="M50 44c2-3 3-7 3-11M53 33c-1 2-3 3-5 3M53 37c-1 1-3 2-5 1M53 41c-1 1-3 1-4 0"
          fill="none" stroke="#FFD600" strokeWidth="1.2" strokeLinecap="round"
        />
        <path
          d="M18 50L32 56L46 50L44 53L32 58L20 53Z"
          fill="#FFD600" opacity="0.8"
        />
      </g>
      {/* Wordmark — FOOS then LIFE, properly spaced */}
      <text
        x="52"
        y="34"
        fontFamily="'Oswald', 'Arial Black', sans-serif"
        fontWeight="700"
        fontSize="30"
        letterSpacing="3"
        fill="#FFFFFF"
      >
        FOOS
      </text>
      <text
        x="142"
        y="34"
        fontFamily="'Oswald', 'Arial Black', sans-serif"
        fontWeight="700"
        fontSize="30"
        letterSpacing="3"
        fill="#FFD600"
      >
        LIFE
      </text>
    </svg>
  );
}
