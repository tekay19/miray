export const fieldClass =
  "w-full border border-hairline bg-plaster px-4 py-3 text-sm text-ink placeholder:text-mist/70 focus:border-walnut disabled:opacity-60";

export function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[10px] tracking-[0.2em] text-mist uppercase">
      {children}
    </span>
  );
}

export function FormStatusMessage({
  status,
  successText,
  errorText,
}: {
  status: "idle" | "submitting" | "success" | "error";
  successText: string;
  errorText: string;
}) {
  return (
    <div role="status" aria-live="polite">
      {status === "success" && (
        <p className="text-sm text-walnut">{successText}</p>
      )}
      {status === "error" && <p className="text-sm text-red-700">{errorText}</p>}
    </div>
  );
}
