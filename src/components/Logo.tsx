type LogoProps = {
  className?: string
  title?: string
}

/**
 * Hand-recreated from the studio's existing Instagram/brand logo screenshot:
 * a black circular badge, an open orange "lens" swoosh, and a bold glossy
 * FOCUS wordmark whose F and S strokes flow into the ring. Approximation,
 * not a traced export — swap for the studio's real vector file when available.
 */
export function Logo({ className, title = 'Dance Studio Focus' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <defs>
        <linearGradient id="focus-ring" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd9ad" />
          <stop offset="30%" stopColor="#ff8f3d" />
          <stop offset="100%" stopColor="#c2470c" />
        </linearGradient>
        <linearGradient id="focus-text" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe4c2" />
          <stop offset="18%" stopColor="#ffa25a" />
          <stop offset="55%" stopColor="#f5701c" />
          <stop offset="100%" stopColor="#b8460a" />
        </linearGradient>
        <filter id="focus-shadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow
            dx="0"
            dy="3"
            stdDeviation="2.5"
            floodColor="#000000"
            floodOpacity="0.55"
          />
        </filter>
      </defs>

      <circle cx="120" cy="120" r="118" fill="#050505" />
      <circle
        cx="120"
        cy="120"
        r="116.5"
        fill="none"
        stroke="#2a2a2a"
        strokeWidth="1"
      />

      <g filter="url(#focus-shadow)">
        <path
          d="M 45 97 C 58 42 89 21 120 21 C 151 21 182 42 195 97"
          fill="none"
          stroke="url(#focus-ring)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M 64 151 C 78 195 158 197 178 151"
          fill="none"
          stroke="url(#focus-ring)"
          strokeWidth="9"
          strokeLinecap="round"
        />

        <text
          x="120"
          y="152"
          textAnchor="middle"
          fontFamily="Poppins, Arial, sans-serif"
          fontWeight="800"
          fontSize="52"
          letterSpacing="-1"
          fill="url(#focus-text)"
          stroke="#3a1505"
          strokeWidth="1.5"
          paintOrder="stroke"
        >
          FOCUS
        </text>
      </g>
    </svg>
  )
}
