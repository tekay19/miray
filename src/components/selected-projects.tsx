"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { PlanMotif } from "@/components/plan-motif";

type ProjectItemData = {
  slug: string;
  title: string;
  location: string;
  year: string;
  area?: string;
  category: string;
  image?: string;
  summary?: string;
};

export function SelectedProjects({
  items,
  heading,
}: {
  locale?: string;
  items: ProjectItemData[];
  heading: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const total = items ? items.length : 0;
  const currentProject = items && items[activeIndex] ? items[activeIndex] : items?.[0];

  useEffect(() => {
    if (!total || !sectionRef.current) return;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = sectionRef.current.clientHeight - window.innerHeight;

      if (sectionHeight <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / sectionHeight));

      const newIndex = Math.min(total - 1, Math.floor(progress * total));
      setActiveIndex(newIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [total]);

  if (!items || items.length === 0 || !currentProject) return null;

  return (
    <section
      ref={sectionRef}
      className="relative bg-ink text-plaster"
      style={{ height: `${Math.max(3, total) * 100}vh` }}
    >
      {/* Sticky Full-Screen HD Showcase Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden select-none">
        
        {/* Full-Screen HD Background Images Layer */}
        {items.map((item, i) => (
          <div
            key={item.slug}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              i === activeIndex
                ? "opacity-100 scale-100 z-10 pointer-events-auto"
                : "opacity-0 scale-105 z-0 pointer-events-none"
            }`}
          >
            {item.image ? (
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-1000 ease-out"
                sizes="100vw"
                priority={i === 0}
              />
            ) : (
              <PlanMotif className="absolute inset-0 h-full w-full text-plaster/[0.08]" />
            )}

            {/* Cinematic Gradient Overlays for High Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/60 pointer-events-none" />
          </div>
        ))}

        {/* Minimalist Floating Overlay UI */}
        <div className="relative z-20 h-full flex flex-col justify-between p-6 sm:p-12 pointer-events-none">
          
          {/* Top Section Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4 pointer-events-auto">
            <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.25em] text-brass uppercase font-medium">
              <span className="h-2 w-2 rounded-full bg-brass animate-pulse" />
              <span>{heading}</span>
            </div>

            <Link
              href="/projeler"
              className="font-mono text-xs tracking-widest text-plaster hover:text-brass uppercase border-b border-plaster/40 pb-0.5 transition-all font-medium"
            >
              <span>Tüm Portfolyoyu Gör →</span>
            </Link>
          </div>

          {/* Bottom Left Minimalist Title & Project Info */}
          <div className="max-w-2xl pointer-events-auto">
            {items.map((item, i) => {
              if (i !== activeIndex) return null;

              return (
                <div key={item.slug} className="animate-hero-in">
                  <div className="inline-block rounded-full border border-brass/40 bg-ink/70 px-3.5 py-1 font-mono text-[10px] tracking-widest text-brass uppercase backdrop-blur-md mb-3">
                    {item.category}
                  </div>

                  <h3 className="font-display-wide text-4xl sm:text-6xl text-plaster font-light tracking-tight leading-tight">
                    {item.title}
                  </h3>

                  <div className="mt-6 flex items-center gap-6">
                    <Link
                      href={{ pathname: "/projeler/[slug]", params: { slug: item.slug } }}
                      className="group flex items-center gap-3 rounded-none border border-brass bg-brass px-6 py-3 font-mono text-xs tracking-widest text-ink uppercase shadow-2xl transition-all duration-300 hover:bg-plaster hover:border-plaster"
                    >
                      <span className="font-semibold">PROJEYİ İNCELE</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Progress Bar & Step Dots */}
          <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] tracking-widest uppercase text-plaster/70 pointer-events-auto">
            <div className="flex items-center gap-2">
              <span className="text-brass">AŞAĞI KAYDIRARAK GEZİNİN ↓</span>
            </div>

            {/* Step Indicators */}
            <div className="flex items-center gap-2">
              {items.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 transition-all duration-300 ${
                    activeIndex === idx
                      ? "w-8 bg-brass"
                      : "w-2.5 bg-white/30 hover:bg-brass/60"
                  }`}
                  aria-label={`Proje ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
