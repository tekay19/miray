type Field = {
  label: string;
  value: string;
};

export function TitleBlock({
  fields,
  tone = "light",
  className = "",
}: {
  fields: Field[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const isDark = tone === "dark";

  return (
    <div
      className={`relative border backdrop-blur-md font-mono text-xs ${
        isDark
          ? "border-brass/30 bg-ink/80 text-plaster shadow-2xl"
          : "border-hairline bg-canvas/90 text-ink shadow-md"
      } ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:flex-wrap divide-y divide-hairline/40 sm:divide-y-0 sm:divide-x divide-hairline">
        {fields.map((field) => (
          <div key={field.label} className="px-5 py-3 sm:px-6">
            <div
              className={`text-[9px] tracking-[0.25em] uppercase font-medium ${
                isDark ? "text-brass/80" : "text-mist"
              }`}
            >
              {field.label}
            </div>
            <div
              className={`mt-0.5 font-mono text-xs font-semibold ${
                isDark ? "text-plaster" : "text-ink"
              }`}
            >
              {field.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
