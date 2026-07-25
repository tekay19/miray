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

const featuredServices = [
  {
    slug: "mimari-projelendirme",
    title: "MİMARİ PROJELENDİRME",
    desc: "Ruhsata esas projeler, kütle tasarımı & çevre düzenleme.",
    icon: "📐",
  },
  {
    slug: "ic-mimarlik",
    title: "İÇ MİMARLIK HİZMETLERİ",
    desc: "Villa, konut ve lüks mekanlara özel iç mimari çözümler.",
    icon: "🛋️",
  },
  {
    slug: "anahtar-teslim",
    title: "ANAHTAR TESLİM UYGULAMA",
    desc: "Şantiye takibi, imalat, ince işçilik ve eksiksiz teslim.",
    icon: "🔑",
  },
];

const secondaryServices = [
  { slug: "mimari-projelendirme", title: "KONSEPT VE ÇEVRE TASARIMI", icon: "🌳" },
  { slug: "anahtar-teslim", title: "TADİLAT VE YENİLEME", icon: "🔨" },
  { slug: "anahtar-teslim", title: "PROJE YÖNETİMİ & DANIŞMANLIK", icon: "💼" },
  { slug: "ic-mimarlik", title: "3D GÖRSELLEŞTİRME & SUNUM", icon: "🖼️" },
  { slug: "mimari-projelendirme", title: "RESTORASYON VE REVİZYON", icon: "🏛️" },
];

const featuredProjects = [
  {
    slug: "soylu-ailesi-villa",
    title: "Soylu Ailesi Villa",
    category: "Villa Mimarisi",
    image: "/images/projects/soylu-ailesi-villa/soylu-01.jpeg",
  },
  {
    slug: "atso-renovasyon",
    title: "ATSO Renovasyon",
    category: "Kurumsal Yenileme",
    image: "/images/projects/atso-renovasyon/atso-01.jpeg",
  },
  {
    slug: "ornek-daire-1plus1",
    title: "Örnek Daire 1+1",
    category: "İç Mimarlık",
    image: "/images/projects/ornek-daire-1plus1/daire-01.jpeg",
  },
  {
    slug: "oktay-kunt-ofis",
    title: "Oktay Kunt Ofis",
    category: "Ofis Tasarımı",
    image: "/images/projects/oktay-kunt-ofis/oktay-01.jpeg",
  },
];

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

                  {/* Mega Dropdown Panel - Hizmetlerimiz */}
                  <div className="pointer-events-none opacity-0 invisible group-hover:pointer-events-auto group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out transform translate-y-2 group-hover:translate-y-0 absolute top-full left-1/2 -translate-x-1/2 w-[92vw] max-w-5xl rounded-2xl border border-brass/30 bg-[#121417]/95 p-8 text-plaster shadow-2xl backdrop-blur-2xl z-50">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] tracking-[0.25em] text-brass uppercase font-semibold">
                          MİRAY MİMARLIK HİZMET ALANLARI
                        </span>
                      </div>
                      <Link
                        href="/hizmetler"
                        className="font-mono text-xs text-brass hover:underline uppercase font-medium tracking-wider"
                      >
                        Tüm Hizmetleri Gör (8 Alan) →
                      </Link>
                    </div>

                    <div className="grid grid-cols-12 gap-8">
                      {/* Left 3 Primary Services */}
                      <div className="col-span-7 space-y-4">
                        <span className="font-mono text-[10px] text-plaster/50 uppercase tracking-widest block mb-2">
                          ANA HİZMET KAPSAMLARI
                        </span>
                        {featuredServices.map((s) => (
                          <Link
                            key={s.slug}
                            href={{ pathname: "/hizmetler/[slug]", params: { slug: s.slug } }}
                            className="group/item flex items-start gap-4 rounded-xl border border-white/5 bg-white/5 p-4 hover:border-brass/50 hover:bg-white/10 transition-all duration-300"
                          >
                            <span className="text-2xl">{s.icon}</span>
                            <div>
                              <h4 className="font-display-normal text-base font-semibold text-plaster group-hover/item:text-brass transition-colors">
                                {s.title}
                              </h4>
                              <p className="font-body mt-1 text-xs text-plaster/70 font-light">
                                {s.desc}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>

                      {/* Right Specialty Services & Contact Card */}
                      <div className="col-span-5 flex flex-col justify-between border-l border-white/10 pl-8">
                        <div>
                          <span className="font-mono text-[10px] text-plaster/50 uppercase tracking-widest block mb-3">
                            UZMANLIK VE DANIŞMANLIK
                          </span>
                          <div className="space-y-2.5">
                            {secondaryServices.map((sec, idx) => (
                              <Link
                                key={idx}
                                href={{ pathname: "/hizmetler/[slug]", params: { slug: sec.slug } }}
                                className="flex items-center gap-2.5 font-mono text-xs text-plaster/85 hover:text-brass transition-colors py-1 border-b border-white/5 last:border-b-0"
                              >
                                <span>{sec.icon}</span>
                                <span>{sec.title}</span>
                              </Link>
                            ))}
                          </div>
                        </div>

                        {/* Direct Contact Card */}
                        <div className="mt-6 rounded-xl border border-brass/30 bg-brass/10 p-4 font-mono text-xs">
                          <div className="text-[10px] text-brass uppercase font-semibold">
                            DOĞRUDAN DANIŞMA HATTI
                          </div>
                          <div className="mt-1 text-plaster font-medium">Mimar: Miray Koyuncu</div>
                          <a
                            href="tel:+905303445282"
                            className="mt-2 inline-flex items-center gap-1.5 text-brass hover:underline font-bold"
                          >
                            <span>📞 +90 530 344 52 82</span>
                          </a>
                        </div>
                      </div>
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

                  {/* Mega Dropdown Panel - Projeler */}
                  <div className="pointer-events-none opacity-0 invisible group-hover:pointer-events-auto group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out transform translate-y-2 group-hover:translate-y-0 absolute top-full left-1/2 -translate-x-1/2 w-[92vw] max-w-5xl rounded-2xl border border-brass/30 bg-[#121417]/95 p-8 text-plaster shadow-2xl backdrop-blur-2xl z-50">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] tracking-[0.25em] text-brass uppercase font-semibold">
                          ÖNE ÇIKAN MİMARİ VE İÇ MİMARLIK PORTFOLYO
                        </span>
                      </div>
                      <Link
                        href="/projeler"
                        className="font-mono text-xs text-brass hover:underline uppercase font-medium tracking-wider"
                      >
                        Tüm Projeleri İncele (8 Proje) →
                      </Link>
                    </div>

                    {/* 4 Project Card Columns */}
                    <div className="grid grid-cols-4 gap-5">
                      {featuredProjects.map((p) => (
                        <Link
                          key={p.slug}
                          href={{ pathname: "/projeler/[slug]", params: { slug: p.slug } }}
                          className="group/proj flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 hover:border-brass/50 hover:bg-white/10 transition-all duration-300"
                        >
                          <div className="relative h-36 w-full overflow-hidden bg-black/40">
                            <Image
                              src={p.image}
                              alt={p.title}
                              fill
                              className="object-cover transition-transform duration-500 group-hover/proj:scale-110"
                              sizes="200px"
                            />
                            <div className="absolute top-2 left-2 rounded bg-black/80 px-2 py-0.5 font-mono text-[9px] text-brass uppercase border border-brass/30">
                              {p.category}
                            </div>
                          </div>
                          <div className="p-3">
                            <h4 className="font-display-normal text-sm font-semibold text-plaster group-hover/proj:text-brass transition-colors leading-snug">
                              {p.title}
                            </h4>
                            <span className="font-mono text-[10px] text-plaster/60 mt-1 block">
                              Detayları Gör →
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs">
                      <span className="text-plaster/70">
                        Ankara Villa, Konut, Ofis ve Restorasyon Uygulamaları
                      </span>
                      <div className="flex items-center gap-4">
                        <a href="tel:+905303445282" className="text-brass hover:underline font-bold">
                          📞 +90 530 344 52 82
                        </a>
                        <span>·</span>
                        <a href="mailto:koyuncumiray@gmail.com" className="text-plaster hover:underline">
                          ✉️ koyuncumiray@gmail.com
                        </a>
                      </div>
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
