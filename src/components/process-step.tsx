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
    <div
      className={`grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 py-8 ${
        isLast ? "" : "border-b border-hairline"
      }`}
    >
      <span className="font-mono text-sm text-brass">{index}</span>
      <h3 className="font-display-normal text-xl text-ink sm:text-2xl">
        {title}
      </h3>
      <span className="hidden sm:block" />
      <p className="font-body max-w-2xl text-[0.95rem] leading-relaxed text-mist">
        {body}
      </p>
    </div>
  );
}
