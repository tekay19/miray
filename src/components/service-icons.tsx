type IconProps = { className?: string };

const shared = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function RenovationIcon({ className = "" }: IconProps) {
  return (
    <svg {...shared} className={className} aria-hidden="true">
      <path d="M6 26 18 14" />
      <path d="M15.5 11.5 20.5 16.5" />
      <path d="M19 8.5 23.5 13" strokeWidth={1.6} />
      <rect x="21.5" y="4.5" width="6" height="6" rx="1" transform="rotate(45 24.5 7.5)" />
      <path d="M6 26 4 28" />
    </svg>
  );
}

export function TurnkeyIcon({ className = "" }: IconProps) {
  return (
    <svg {...shared} className={className} aria-hidden="true">
      <circle cx="11" cy="11" r="5.5" />
      <path d="M15 15 27 27" />
      <path d="M22 22 25 19" />
      <path d="M24.5 24.5 27.5 21.5" />
    </svg>
  );
}

export function ConsultingIcon({ className = "" }: IconProps) {
  return (
    <svg {...shared} className={className} aria-hidden="true">
      <path d="M6 8h20v13H14l-5 4v-4H6z" />
      <path d="M11 13.5h10" />
      <path d="M11 17.5h6" />
    </svg>
  );
}

/** Matches the display order of the `services.items` translation array. */
export const serviceIcons = [RenovationIcon, TurnkeyIcon, ConsultingIcon];
