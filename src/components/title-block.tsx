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
      className={`flex flex-col border backdrop-blur-sm sm:flex-row sm:flex-wrap ${
        isDark
          ? "border-plaster/25 bg-ink/60"
          : "border-hairline bg-canvas/90"
      } ${className}`}
    >
      {fields.map((field, i) => (
        <div
          key={field.label}
          className={`px-4 py-3 sm:px-6 ${
            i > 0
              ? isDark
                ? "border-t border-plaster/25 sm:border-t-0 sm:border-l"
                : "border-t border-hairline sm:border-t-0 sm:border-l"
              : ""
          }`}
        >
          <div
            className={`font-mono text-[10px] tracking-[0.2em] uppercase ${
              isDark ? "text-plaster/60" : "text-mist"
            }`}
          >
            {field.label}
          </div>
          <div
            className={`mt-1 font-mono text-sm ${isDark ? "text-plaster" : "text-ink"}`}
          >
            {field.value}
          </div>
        </div>
      ))}
    </div>
  );
}
