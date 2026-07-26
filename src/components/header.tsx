"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import Image from "next/image";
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

const FEATURED_PROJECT_SLUGS = [
  "soylu-ailesi-villa",
  "oktay-kunt-ofis",
  "goviato-kafe",
  "ornek-daire-1plus1",
];

type ServiceItem = { slug: string; title: string; tag: string; cardText: string };
type ProjectItem = { slug: string; title: string; category: string; image?: string };

const SCROLL_THRESHOLD = 300;

export function Header() {
  const t = useTranslations("nav");
  const tServices = useTranslations("services");
  const tProjects = useTranslations("projects");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";
  const overlay = isHome && !scrolled && !open;

  const allServiceItems = tServices.raw("items") as ServiceItem[];

  const allProjectItems = tProjects.raw("items") as ProjectItem[];
  const featuredProjects = FEATURED_PROJECT_SLUGS.map((slug) =>
    allProjectItems.find((p) => p.slug === slug),
  ).filter((p): p is ProjectItem => Boolean(p));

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

        {/* Desktop Navigation with Luxury Dropdowns */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;

            // Hizmetlerimiz Dropdown
            if (link.key === "services") {
              return (
                <div key={link.key} className="group relative flex items-center h-16">
                  <Link
                    href="/hizmetler"
                    className={`inline-flex items-center gap-1 text-sm transition-colors font-medium ${
                      overlay
                        ? active
                          ? "text-plaster"
                          : "text-plaster/70 hover:text-plaster"
                        : active
                          ? "text-ink"
                          : "text-mist hover:text-ink"
                    }`}
                  >
                    <span>{t(link.key)}</span>
                    <span className="text-[10px] transition-transform duration-300 group-hover:rotate-180 text-brass">
                      ▼
                    </span>
                  </Link>

                  {/* Invisible Hover Bridge to prevent premature closing */}
                  <div className="absolute top-full left-0 right-0 h-4 bg-transparent" />

                  {/* Dropdown Panel - Hizmetlerimiz */}
                  <div className="pointer-events-none opacity-0 invisible group-hover:pointer-events-auto group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-out transform translate-y-1 group-hover:translate-y-0 absolute top-full left-1/2 -translate-x-1/2 w-[88vw] max-w-md border border-hairline bg-canvas py-3 text-ink shadow-xl z-50">
                    {allServiceItems.map((s) => (
                      <Link
                        key={s.slug}
                        href={{ pathname: "/hizmetler/[slug]", params: { slug: s.slug } }}
                        className="block px-6 py-2 text-sm text-ink transition-colors hover:bg-plaster hover:text-walnut"
                      >
                        {s.title}
                      </Link>
                    ))}
                    <div className="mt-1 border-t border-hairline px-6 pt-3">
                      <Link
                        href="/hizmetler"
                        className="font-mono text-[11px] text-mist uppercase tracking-widest transition-colors hover:text-walnut"
                      >
                        Tümünü Gör →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

            // Projeler Dropdown
            if (link.key === "projects") {
              return (
                <div key={link.key} className="group relative flex items-center h-16">
                  <Link
                    href="/projeler"
                    className={`inline-flex items-center gap-1 text-sm transition-colors font-medium ${
                      overlay
                        ? active
                          ? "text-plaster"
                          : "text-plaster/70 hover:text-plaster"
                        : active
                          ? "text-ink"
                          : "text-mist hover:text-ink"
                    }`}
                  >
                    <span>{t(link.key)}</span>
                    <span className="text-[10px] transition-transform duration-300 group-hover:rotate-180 text-brass">
                      ▼
                    </span>
                  </Link>

                  {/* Invisible Hover Bridge to prevent premature closing */}
                  <div className="absolute top-full left-0 right-0 h-4 bg-transparent" />

                  {/* Dropdown Panel - Projeler */}
                  <div className="pointer-events-none opacity-0 invisible group-hover:pointer-events-auto group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-out transform translate-y-1 group-hover:translate-y-0 absolute top-full left-1/2 -translate-x-1/2 w-[88vw] max-w-sm border border-hairline bg-canvas py-3 text-ink shadow-xl z-50">
                    {featuredProjects.slice(0, 4).map((p) => (
                      <Link
                        key={p.slug}
                        href={{ pathname: "/projeler/[slug]", params: { slug: p.slug } }}
                        className="flex items-center gap-3 px-6 py-2 transition-colors hover:bg-plaster"
                      >
                        <span className="relative h-9 w-12 shrink-0 overflow-hidden border border-hairline bg-plaster">
                          {p.image && (
                            <Image src={p.image} alt="" fill className="object-cover" sizes="48px" />
                          )}
                        </span>
                        <span className="text-sm text-ink transition-colors group-hover:text-walnut">
                          {p.title}
                        </span>
                      </Link>
                    ))}
                    <div className="mt-1 border-t border-hairline px-6 pt-3">
                      <Link
                        href="/projeler"
                        className="font-mono text-[11px] text-mist uppercase tracking-widest transition-colors hover:text-walnut"
                      >
                        Tümünü Gör →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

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

      {/* Mobile Drawer */}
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
