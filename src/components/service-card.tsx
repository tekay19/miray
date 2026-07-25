"use client";

import { useState, useRef } from "react";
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
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="perspective-1000 h-full">
      <Link
        ref={cardRef}
        href={href}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          transform: isHovered ? "translateY(-4px)" : "translateY(0px)",
          transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, box-shadow 0.4s ease",
        }}
        className={`group relative flex h-full flex-col justify-between border border-black/5 bg-canvas transition-all duration-500 hover:border-brass/50 hover:shadow-xl ${
          large ? "p-8 sm:p-10" : "p-6 sm:p-8"
        }`}
      >
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-brass px-2.5 py-0.5 rounded border border-brass/20 bg-brass/5">
              {index}
            </span>
            <span className="font-mono text-[10px] tracking-[0.25em] text-mist uppercase group-hover:text-ink transition-colors">
              {tag}
            </span>
          </div>

          <h3
            className={`font-display-normal mt-5 text-ink font-light transition-colors group-hover:text-walnut-dark ${
              large ? "text-2xl sm:text-3xl" : "text-xl"
            }`}
          >
            {title}
          </h3>

          <p className="font-body mt-4 text-[0.95rem] leading-relaxed text-mist group-hover:text-ink/85 transition-colors font-light">
            {body}
          </p>
        </div>

        <div className="mt-8 flex items-center gap-2 font-mono text-xs tracking-widest text-ink uppercase group-hover:text-walnut font-medium border-t border-black/5 pt-4">
          <span>İncele</span>
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </div>
      </Link>
    </div>
  );
}
