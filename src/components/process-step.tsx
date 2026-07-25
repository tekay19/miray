export function ProcessStep({
  index,
  title,
  body,
  isLast = false,
}: {
  index: string;
  title: string;
  body: string;
  isLast?: boolean;
}) {
  return (
    <div className="relative pl-10 sm:pl-16 pb-12 last:pb-0 group">
      {/* Vertical Timeline Connection Line */}
      {!isLast && (
        <span
          className="absolute left-4 sm:left-6 top-8 bottom-0 w-0.5 bg-gradient-to-b from-brass/50 via-brass/20 to-hairline"
          aria-hidden="true"
        />
      )}

      {/* Timeline Node Badge */}
      <span className="absolute left-0 sm:left-2 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-brass bg-brass/10 font-mono text-xs font-bold text-brass transition-transform duration-300 group-hover:scale-110 group-hover:bg-brass group-hover:text-ink shadow-md">
        {index}
      </span>

      {/* Step Card Content */}
      <div className="border border-hairline bg-canvas p-6 sm:p-8 transition-all duration-300 group-hover:border-brass group-hover:shadow-xl group-hover:-translate-y-1">
        <span className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase font-semibold">
          Aşama {index}
        </span>
        <h3 className="font-display-normal mt-1 text-xl sm:text-2xl text-ink group-hover:text-walnut transition-colors">
          {title}
        </h3>
        <p className="font-body mt-3 text-[0.98rem] leading-relaxed text-mist group-hover:text-ink/80 transition-colors">
          {body}
        </p>
      </div>
    </div>
  );
}
