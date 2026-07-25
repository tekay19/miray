import Link from "next/link";
import { PlanMotif } from "@/components/plan-motif";

export function ProjectCard({
  href,
  title,
  location,
  year,
  area,
  category,
}: {
  href: string;
  title: string;
  location: string;
  year: string;
  area: string;
  category: string;
}) {
  return (
    <Link
      href={href}
      className="group block border border-hairline bg-canvas transition-colors hover:border-walnut"
    >
      <div className="relative h-64 overflow-hidden bg-plaster">
        <PlanMotif className="absolute inset-0 h-full w-full text-walnut/[0.09] transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="border-t border-hairline p-5">
        <span className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
          {category}
        </span>
        <h3 className="font-display-normal mt-2 text-lg text-ink">{title}</h3>
        <p className="mt-1 font-mono text-xs text-mist">
          {location} · {year} · {area}
        </p>
      </div>
    </Link>
  );
}
