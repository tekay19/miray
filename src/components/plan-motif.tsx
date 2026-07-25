/**
 * Bespoke Precision CAD Architectural Wireframe & Blueprint Artwork.
 * Re-interpreted from scratch with CAD structural grid axis (A1, B2, C3),
 * dimension lines, elevation markers (+3.40m), stair contours, radius arcs,
 * and structural column grids for an authentic architectural studio aesthetic.
 */
export function PlanMotif({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 700"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round">
        {/* Structural Grid Axis Lines */}
        <line x1="100" y1="50" x2="100" y2="650" strokeDasharray="4 4" opacity="0.4" />
        <line x1="300" y1="50" x2="300" y2="650" strokeDasharray="4 4" opacity="0.4" />
        <line x1="550" y1="50" x2="550" y2="650" strokeDasharray="4 4" opacity="0.4" />
        <line x1="850" y1="50" x2="850" y2="650" strokeDasharray="4 4" opacity="0.4" />

        <line x1="50" y1="100" x2="950" y2="100" strokeDasharray="4 4" opacity="0.4" />
        <line x1="50" y1="280" x2="950" y2="280" strokeDasharray="4 4" opacity="0.4" />
        <line x1="50" y1="480" x2="950" y2="480" strokeDasharray="4 4" opacity="0.4" />

        {/* Axis Bubble Markers */}
        <circle cx="100" cy="35" r="12" opacity="0.6" />
        <text x="100" y="39" fontSize="10" fontFamily="monospace" textAnchor="middle" fill="currentColor" opacity="0.7">A1</text>

        <circle cx="300" cy="35" r="12" opacity="0.6" />
        <text x="300" y="39" fontSize="10" fontFamily="monospace" textAnchor="middle" fill="currentColor" opacity="0.7">B2</text>

        <circle cx="550" cy="35" r="12" opacity="0.6" />
        <text x="550" y="39" fontSize="10" fontFamily="monospace" textAnchor="middle" fill="currentColor" opacity="0.7">C3</text>

        <circle cx="850" cy="35" r="12" opacity="0.6" />
        <text x="850" y="39" fontSize="10" fontFamily="monospace" textAnchor="middle" fill="currentColor" opacity="0.7">D4</text>

        {/* Outer Architectural Envelope Walls */}
        <rect x="100" y="100" width="750" height="380" strokeWidth="1.5" />
        <rect x="108" y="108" width="734" height="364" strokeWidth="0.5" opacity="0.5" />

        {/* Interior Space Division & Wall Cutouts */}
        <rect x="100" y="100" width="200" height="180" strokeWidth="1.2" />
        <rect x="300" y="100" width="250" height="180" strokeWidth="1.2" />
        <rect x="550" y="100" width="300" height="220" strokeWidth="1.2" />

        <rect x="100" y="280" width="450" height="200" strokeWidth="1.2" />
        <rect x="550" y="320" width="300" height="160" strokeWidth="1.2" />

        {/* Door Swing Arcs */}
        <path d="M 300 160 A 60 60 0 0 1 360 220" strokeDasharray="2 2" opacity="0.6" />
        <line x1="300" y1="160" x2="300" y2="220" opacity="0.6" />

        <path d="M 550 380 A 60 60 0 0 1 610 440" strokeDasharray="2 2" opacity="0.6" />
        <line x1="550" y1="380" x2="550" y2="440" opacity="0.6" />

        {/* Staircase Steps Vector */}
        <g opacity="0.5">
          <line x1="320" y1="300" x2="420" y2="300" />
          <line x1="320" y1="315" x2="420" y2="315" />
          <line x1="320" y1="330" x2="420" y2="330" />
          <line x1="320" y1="345" x2="420" y2="345" />
          <line x1="320" y1="360" x2="420" y2="360" />
          <line x1="320" y1="375" x2="420" y2="375" />
          <line x1="320" y1="390" x2="420" y2="390" />
          <line x1="320" y1="405" x2="420" y2="405" />
          <line x1="370" y1="290" x2="370" y2="415" strokeDasharray="3 3" />
        </g>

        {/* Structural Column Grids (Solid CAD Blocks) */}
        <rect x="94" y="94" width="12" height="12" fill="currentColor" opacity="0.5" />
        <rect x="294" y="94" width="12" height="12" fill="currentColor" opacity="0.5" />
        <rect x="544" y="94" width="12" height="12" fill="currentColor" opacity="0.5" />
        <rect x="844" y="94" width="12" height="12" fill="currentColor" opacity="0.5" />

        <rect x="94" y="274" width="12" height="12" fill="currentColor" opacity="0.5" />
        <rect x="294" y="274" width="12" height="12" fill="currentColor" opacity="0.5" />
        <rect x="544" y="274" width="12" height="12" fill="currentColor" opacity="0.5" />
        <rect x="844" y="274" width="12" height="12" fill="currentColor" opacity="0.5" />

        <rect x="94" y="474" width="12" height="12" fill="currentColor" opacity="0.5" />
        <rect x="294" y="474" width="12" height="12" fill="currentColor" opacity="0.5" />
        <rect x="544" y="474" width="12" height="12" fill="currentColor" opacity="0.5" />
        <rect x="844" y="474" width="12" height="12" fill="currentColor" opacity="0.5" />

        {/* Dimension Guidance Lines with Arrowheads */}
        <line x1="100" y1="520" x2="850" y2="520" opacity="0.6" />
        <line x1="100" y1="512" x2="100" y2="528" opacity="0.6" />
        <line x1="300" y1="512" x2="300" y2="528" opacity="0.6" />
        <line x1="550" y1="512" x2="550" y2="528" opacity="0.6" />
        <line x1="850" y1="512" x2="850" y2="528" opacity="0.6" />

        {/* Elevation Marker Icons (+3.40m) */}
        <g opacity="0.6" transform="translate(180, 200)">
          <circle cx="0" cy="0" r="10" />
          <line x1="-10" y1="0" x2="10" y2="0" />
          <line x1="0" y1="-10" x2="0" y2="10" />
          <text x="14" y="4" fontSize="9" fontFamily="monospace" fill="currentColor">+3.40m</text>
        </g>

        <g opacity="0.6" transform="translate(680, 210)">
          <circle cx="0" cy="0" r="10" />
          <line x1="-10" y1="0" x2="10" y2="0" />
          <line x1="0" y1="-10" x2="0" y2="10" />
          <text x="14" y="4" fontSize="9" fontFamily="monospace" fill="currentColor">+0.00m</text>
        </g>
      </g>
    </svg>
  );
}
