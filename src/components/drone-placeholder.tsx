import { PlanMotif } from "@/components/plan-motif";

export function DronePlaceholder({
  heading,
  note,
}: {
  heading: string;
  note: string;
}) {
  return (
    <div>
      <span className="mb-3 block font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
        {heading}
      </span>
      <div className="relative flex h-[280px] items-center justify-center overflow-hidden border border-hairline bg-ink sm:h-[360px]">
        <PlanMotif className="absolute inset-0 h-full w-full text-plaster/[0.08]" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-plaster/40">
          <svg
            viewBox="0 0 24 24"
            className="ml-1 h-6 w-6 text-plaster"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
      <p className="font-body mt-2 text-xs text-mist italic">{note}</p>
    </div>
  );
}
