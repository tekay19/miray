"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { LogoMark } from "@/components/logo";
import { PlanMotif } from "@/components/plan-motif";

type ServiceCardData = {
  slug: string;
  href: string;
  title: string;
  image?: string;
};

export function ServicesShowcase({
  heading = "Hizmetlerimiz",
}: {
  heading?: string;
  intro?: string;
  items?: unknown;
}) {
  const cards: ServiceCardData[] = [
    {
      slug: "mimari-projelendirme",
      href: "/hizmetler/mimari-projelendirme",
      title: "MİMARİ PROJELENDİRME",
      image: "/images/projects/soylu-ailesi-villa/soylu-01.jpeg",
    },
    {
      slug: "konsept-cevre-tasarimi",
      href: "/hizmetler/mimari-projelendirme",
      title: "KONSEPT VE ÇEVRE TASARIMI",
      image: "/images/projects/goviato-kafe/goviato-kafe-01.jpeg",
    },
    {
      slug: "ic-mimarlik",
      href: "/hizmetler/ic-mimarlik",
      title: "İÇ MİMARLIK HİZMETLERİ",
      image: "/images/projects/ornek-daire-1plus1/daire-01.jpeg",
    },
    {
      slug: "anahtar-teslim",
      href: "/hizmetler/anahtar-teslim",
      title: "ANAHTAR TESLİM UYGULAMA",
      image: "/images/projects/atso-renovasyon/atso-01.jpeg",
    },
    {
      slug: "proje-yonetimi",
      href: "/hizmetler/anahtar-teslim",
      title: "PROJE YÖNETİMİ & DANIŞMANLIK",
      image: "/images/projects/oktay-kunt-ofis/oktay-kunt-01.jpeg",
    },
    {
      slug: "tadilat-yenileme",
      href: "/hizmetler/anahtar-teslim",
      title: "TADİLAT VE YENİLEME",
      image: "/images/projects/apartman-giris-tasarimi/apartman-01.jpeg",
    },
    {
      slug: "3d-gorsellestirme",
      href: "/hizmetler/ic-mimarlik",
      title: "3D GÖRSELLEŞTİRME & SUNUM",
      image: "/images/projects/japon-pazari-makam-odasi/japon-01.jpeg",
    },
    {
      slug: "restorasyon-revizyon",
      href: "/hizmetler/mimari-projelendirme",
      title: "RESTORASYON VE REVİZYON",
      image: "/images/projects/makam-odasi-tasarimi/makam-01.jpeg",
    },
  ];

  return (
    <section className="relative border-y border-black/5 bg-[#f4f4f4] py-16 sm:py-24 text-ink select-none">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        
        {/* Section Heading */}
        <div className="mb-10 text-left">
          <h2 className="font-display-wide text-3xl sm:text-4xl text-ink font-bold tracking-tight uppercase">
            {heading}
          </h2>
        </div>

        {/* Mosart-Style 4-Column Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => (
            <Link
              key={card.slug}
              href={{ pathname: "/hizmetler/[slug]", params: { slug: card.slug === "konsept-cevre-tasarimi" || card.slug === "restorasyon-revizyon" ? "mimari-projelendirme" : card.slug === "3d-gorsellestirme" ? "ic-mimarlik" : card.slug === "proje-yonetimi" || card.slug === "tadilat-yenileme" ? "anahtar-teslim" : card.slug } }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-lg transition-all duration-400 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Top Dark Box with Logo & Photo Overlay */}
              <div className="relative h-48 sm:h-56 w-full bg-[#121417] flex items-center justify-center p-6 overflow-hidden">
                {card.image ? (
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover opacity-35 transition-all duration-700 group-hover:scale-110 group-hover:opacity-50"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                ) : (
                  <PlanMotif className="absolute inset-0 h-full w-full text-white/10" />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-transparent to-transparent opacity-80" />

                {/* Center Brand Logo / Emblem */}
                <div className="relative z-10 scale-90 group-hover:scale-100 transition-transform duration-300">
                  <LogoMark tone="light" />
                </div>
              </div>

              {/* Bottom White Box with Bold Centered Service Name */}
              <div className="flex items-center justify-center bg-white px-4 py-5 sm:py-6 text-center border-t border-black/5">
                <h3 className="font-display-wide text-sm sm:text-base font-bold text-ink tracking-wide uppercase group-hover:text-brass transition-colors">
                  {card.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
