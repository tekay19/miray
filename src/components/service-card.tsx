import type { ComponentType } from "react";

export function ServiceCard({
  tag,
  title,
  body,
  icon: Icon,
}: {
  tag: string;
  title: string;
  body: string;
  icon: ComponentType<{ className?: string }>;
}) {
  return (
    <div className="group border border-hairline bg-canvas p-7 transition-colors hover:border-walnut">
      <Icon className="h-8 w-8 text-walnut" />
      <span className="mt-5 block font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
        {tag}
      </span>
      <h3 className="font-display-normal mt-3 text-xl text-ink">{title}</h3>
      <p className="font-body mt-3 text-[0.95rem] leading-relaxed text-mist">
        {body}
      </p>
    </div>
  );
}
