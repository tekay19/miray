"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/logo";
import { LocaleSwitcher } from "@/components/locale-switcher";

const links = [
  { href: "/", key: "home" },
  { href: "/hakkimizda", key: "about" },
  { href: "/hizmetler", key: "services" },
  { href: "/projeler", key: "projects" },
  { href: "/surec", key: "process" },
  { href: "/blog", key: "blog" },
] as const;

const SCROLL_THRESHOLD = 300;

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";
  const overlay = isHome && !scrolled && !open;

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-400 ${
        overlay
          ? "border-transparent bg-transparent"
          : "border-hairline bg-canvas/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo tone={overlay ? "light" : "dark"} />

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.key}
                href={link.href}
                className={`text-sm transition-colors ${
                  overlay
                    ? active
                      ? "text-plaster"
                      : "text-plaster/70 hover:text-plaster"
                    : active
                      ? "text-ink"
                      : "text-mist hover:text-ink"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {t(link.key)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <LocaleSwitcher tone={overlay ? "light" : "dark"} />
          <Link
            href="/on-kesif"
            className={`border px-4 py-2 text-xs tracking-[0.08em] uppercase transition-colors ${
              overlay
                ? "border-plaster/50 text-plaster hover:bg-plaster hover:text-ink"
                : "border-ink text-ink hover:bg-ink hover:text-plaster"
            }`}
          >
            {t("cta")}
          </Link>
        </div>

        <button
          type="button"
          className="flex flex-col gap-1.5 p-2 md:hidden"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-px w-6 transition-transform ${overlay ? "bg-plaster" : "bg-ink"} ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 transition-transform ${overlay ? "bg-plaster" : "bg-ink"} ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <div className="border-t border-hairline bg-canvas px-5 pt-2 pb-6 md:hidden">
          <nav className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-hairline py-3 text-base text-ink"
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between">
            <LocaleSwitcher />
            <Link
              href="/on-kesif"
              onClick={() => setOpen(false)}
              className="border border-ink px-4 py-2 text-xs tracking-[0.08em] text-ink uppercase"
            >
              {t("cta")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
