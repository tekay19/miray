"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export function ProjectGalleryHero({
  title,
  category,
  images,
  backLabel,
}: {
  title: string;
  category: string;
  year?: string;
  location?: string;
  area?: string;
  images: string[];
  backLabel: string;
  specLabels?: { location: string; year: string; area: string; category: string };
}) {
  const [index, setIndex] = useState(0);
  const total = images.length;
  const current = images[index];

  function next() {
    if (total > 0) setIndex((i) => (i + 1) % total);
  }
  function prev() {
    if (total > 0) setIndex((i) => (i - 1 + total) % total);
  }

  return (
    <section className="border-b border-black/5 bg-canvas pt-24 pb-10 sm:pt-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center justify-between gap-4 mb-4">
          <Link
            href="/projeler"
            className="font-mono text-xs tracking-widest text-mist uppercase hover:text-ink transition-colors"
          >
            ← {backLabel}
          </Link>

          <span className="font-mono text-[10px] tracking-widest text-brass uppercase border border-brass/30 px-2.5 py-1 bg-brass/10 font-semibold">
            {category}
          </span>
        </div>

        <h1 className="font-display-wide text-3xl sm:text-5xl text-ink font-light tracking-tight">
          {title}
        </h1>

        {current && (
          <div className="relative mt-8">
            <div className="relative h-[360px] w-full overflow-hidden border border-black/5 bg-plaster sm:h-[520px] shadow-xl">
              <Image
                src={current}
                alt={title}
                fill
                className="object-cover transition-all duration-300"
                sizes="(max-width: 1200px) 100vw, 1200px"
                priority
              />
            </div>

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Önceki görsel"
                  className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-black/10 bg-canvas/90 text-ink transition-colors hover:border-brass hover:text-brass"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Sonraki görsel"
                  className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-black/10 bg-canvas/90 text-ink transition-colors hover:border-brass hover:text-brass"
                >
                  →
                </button>
              </>
            )}
          </div>
        )}

        {total > 1 && (
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {images.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setIndex(i)}
                className={`relative h-16 w-24 shrink-0 overflow-hidden border transition-all ${
                  index === i ? "border-brass scale-105" : "border-black/10 opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={img} alt="" fill className="object-cover" sizes="96px" />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
