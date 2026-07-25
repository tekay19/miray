"use client";

import { useEffect, useState } from "react";
import { usePathname } from "@/i18n/navigation";

export function ScrollRailIndicator() {
  const pathname = usePathname();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(1);
  const [isVisible, setIsVisible] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    // Only active on home page and desktop screens
    if (!isHome || !window.matchMedia("(min-width: 1024px)").matches) {
      setIsVisible(false);
      return;
    }
    setIsVisible(true);

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);

      // Section calculation for Home Page
      if (progress < 20) {
        setActiveSection(1);
      } else if (progress < 50) {
        setActiveSection(2);
      } else if (progress < 75) {
        setActiveSection(3);
      } else {
        setActiveSection(4);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  if (!isHome || !isVisible) return null;

  const sections = [
    { id: 1, label: "GİRİŞ" },
    { id: 2, label: "PROJELER" },
    { id: 3, label: "HİZMETLER" },
    { id: 4, label: "SÜREÇ" },
  ];

  const scrollToPercent = (percent: number) => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: (percent / 100) * totalHeight,
      behavior: "smooth",
    });
  };

  return (
    <div
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 font-mono text-[10px] tracking-widest lg:flex select-none"
      aria-hidden="true"
    >
      {/* Current Active Section Label */}
      <div className="flex items-center gap-2 rounded border border-brass/30 bg-ink/90 px-3 py-1 text-brass shadow-lg backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-brass animate-pulse" />
        <span>0{activeSection} / {sections[activeSection - 1]?.label}</span>
      </div>

      {/* Vertical Rail Line with Moving Indicator */}
      <div className="relative h-44 w-1 rounded-full bg-black/10 dark:bg-white/10">
        <div
          className="absolute top-0 left-0 w-full rounded-full bg-brass transition-all duration-300 ease-out shadow-sm"
          style={{ height: `${scrollProgress}%` }}
        />

        {/* Section Dots */}
        {sections.map((sec, i) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollToPercent((i / (sections.length - 1)) * 90)}
            className={`absolute left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
              activeSection === sec.id
                ? "border-brass bg-brass scale-125 shadow-md"
                : "border-mist/40 bg-canvas hover:border-brass"
            }`}
            style={{ top: `${(i / (sections.length - 1)) * 90}%` }}
            title={sec.label}
          />
        ))}
      </div>

      {/* Down Arrow Guidance Cue */}
      <div className="flex items-center gap-1 text-[9px] text-mist uppercase tracking-widest">
        <span>KAYDIR</span>
        <span className="animate-bounce">↓</span>
      </div>
    </div>
  );
}
