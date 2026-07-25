import Link from "next/link";

export function ServiceCard({
  href,
  index,
  tag,
  title,
  body,
  large = false,
}: {
  href: string;
  index: string;
  tag: string;
  title: string;
  body: string;
  large?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group block border border-hairline bg-canvas transition-colors hover:border-walnut ${
        large ? "p-8" : "p-6"
      }`}
    >
      <span className="font-mono text-xs text-brass">{index}</span>
      <span className="mt-3 block font-mono text-[10px] tracking-[0.2em] text-mist uppercase">
        {tag}
      </span>
      <h3
        className={`font-display-normal mt-3 text-ink ${large ? "text-2xl" : "text-lg"}`}
      >
        {title}
      </h3>
      <p className="font-body mt-3 text-[0.95rem] leading-relaxed text-mist">
        {body}
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm text-ink transition-colors group-hover:text-walnut">
        <span className="inline-block transition-transform group-hover:translate-x-1.5">
          →
        </span>
      </span>
    </Link>
  );
}
