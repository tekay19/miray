"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function FloatingCta() {
  const t = useTranslations("nav");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      // Show when scrolled past hero (approx 500px)
      if (window.scrollY > 450) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <aside className="fixed bottom-6 right-6 z-50 animate-hero-in">
      <Link
        href="/on-kesif"
        className="group flex items-center gap-3 rounded-none border border-brass/40 bg-ink/90 px-5 py-3 text-xs tracking-[0.1em] text-plaster uppercase backdrop-blur-md shadow-2xl transition-all duration-300 hover:border-brass hover:bg-ink hover:scale-105"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-brass" />
        </span>
        <span className="font-mono">{t("cta")}</span>
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </Link>
    </aside>
  );
}
