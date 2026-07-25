"use client";

import { useState, useRef } from "react";
import { useTranslations } from "next-intl";
import { PlanMotif } from "@/components/plan-motif";
import { MagneticButton } from "@/components/magnetic-button";

export function Hero() {
  const t = useTranslations("hero");
  const sectionRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[96svh] w-full overflow-hidden bg-ink text-plaster flex flex-col justify-between"
    >
      {/* Background Soft Blueprint Motif */}
      <div className="animate-hero-zoom absolute inset-0 bg-gradient-to-b from-[#2d1e16] via-[#1a1918] to-ink">
        <PlanMotif className="absolute inset-0 h-full w-full text-plaster/[0.06]" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}% ${mousePos.y}%, rgba(184, 150, 89, 0.12), transparent 80%)`,
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" />

      {/* Main Apple / Norm Launch Area */}
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-6 pt-36 pb-12 sm:px-10">
        <div className="animate-hero-in max-w-3xl" style={{ animationDelay: "80ms" }}>
          
          {/* Quiet Studio Tag */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-brass/25 bg-brass/10 px-4 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-brass opacity-90" />
            <span className="font-mono text-[11px] tracking-[0.25em] text-brass uppercase font-medium">
              {t("eyebrow")}
            </span>
          </div>

          {/* Quiet Bold Typography */}
          <h1 className="font-display-wide mt-8 text-4xl leading-[1.04] text-plaster sm:text-6xl lg:text-7xl font-light tracking-tight">
            {t("headline")}
          </h1>

          <p className="font-body mt-7 max-w-xl text-lg text-plaster/80 sm:text-xl leading-relaxed font-light">
            {t("subhead")}
          </p>

          {/* Understated Magnetic Actions */}
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <MagneticButton href="/on-kesif" variant="primary">
              {t("ctaPrimary")}
            </MagneticButton>
            <MagneticButton href="/surec" variant="outline">
              {t("ctaSecondary")}
            </MagneticButton>
          </div>
        </div>

        {/* Quiet Bottom Footer */}
        <div className="relative mt-20 flex items-center justify-between pt-6 border-t border-white/10">
          <div className="font-mono text-xs text-brass tracking-[0.2em] uppercase font-medium">
            Miray Mimarlık & Mühendislik
          </div>

          <div className="animate-hero-in flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-plaster/60 uppercase">
            <span>Scroll</span>
            <div className="relative h-6 w-3.5 rounded-full border border-plaster/30 p-0.5 flex justify-center">
              <div className="h-1.2 w-0.5 rounded-full bg-brass animate-scroll-line" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
