/**
 * Abstract architectural-plan line motif used as placeholder atmosphere
 * wherever real photography (interiors, drone, 360°) hasn't landed yet.
 * Reads as a floor plan / contour drawing rather than a literal photo stand-in.
 */
export function PlanMotif({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="60" y="60" width="680" height="480" />
        <rect x="60" y="60" width="300" height="220" />
        <rect x="360" y="60" width="380" height="140" />
        <rect x="60" y="280" width="300" height="260" />
        <rect x="360" y="200" width="180" height="340" />
        <rect x="540" y="200" width="200" height="150" />
        <path d="M60 380 H360" />
        <path d="M540 350 V540" />
        <circle cx="210" cy="170" r="90" />
        <path d="M120 60 V-20" />
        <path d="M680 60 V-20" />
        <path d="M60 150 H-20" />
        <path d="M60 450 H-20" />
      </g>
    </svg>
  );
}
