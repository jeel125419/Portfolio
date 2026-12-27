export function OrbitVisual({ className = '' }) {
  return (
    <div className={`relative select-none ${className}`.trim()} aria-hidden="true">
      <svg
        viewBox="0 0 280 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        {/* Outer orbit ring */}
        <circle
          cx="140"
          cy="140"
          r="124"
          stroke="#E6E4DE"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        {/* Middle accent orbit ring */}
        <circle
          cx="140"
          cy="140"
          r="88"
          stroke="#3730A3"
          strokeWidth="1.25"
          strokeOpacity="0.28"
        />
        {/* Inner orbit ring */}
        <circle cx="140" cy="140" r="52" stroke="#E6E4DE" strokeWidth="1" />

        {/* Subtle tilted ellipse path */}
        <ellipse
          cx="140"
          cy="140"
          rx="116"
          ry="44"
          transform="rotate(-24 140 140)"
          stroke="#3730A3"
          strokeWidth="1"
          strokeOpacity="0.16"
        />

        {/* Core body */}
        <circle cx="140" cy="140" r="18" fill="#EEF2FF" />
        <circle cx="140" cy="140" r="9" fill="#3730A3" />

        {/* Orbiting bodies — one slow 20s loop (off under prefers-reduced-motion) */}
        <g className="orbit-loop">
          <circle cx="228" cy="140" r="5.5" fill="#171717" />
          <circle cx="64" cy="184" r="4" fill="#3730A3" />
          <circle cx="140" cy="16" r="3" fill="#5F5F66" fillOpacity="0.65" />
        </g>
      </svg>
    </div>
  )
}
