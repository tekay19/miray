import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { PlanMotif } from "@/components/plan-motif";
import { ServicesShowcase } from "@/components/services-showcase";
import { MagneticButton } from "@/components/magnetic-button";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.services" });
  return { title: t("title"), description: t("description") };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const tHome = await getTranslations("home");

  return (
    <>
      {/* Compact Luxury Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#3d2416] via-[#1a1815] to-ink text-plaster pt-24 pb-8 sm:pt-28 sm:pb-10">
        <PlanMotif className="absolute inset-0 h-full w-full text-plaster/[0.08]" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-brass uppercase mb-3">
            <Link href="/" className="hover:underline">Ana Sayfa</Link>
            <span>/</span>
            <span>Hizmetlerimiz</span>
          </div>

          <div className="border-l-2 border-brass pl-4 sm:pl-6 max-w-3xl">
            <h1 className="font-display-wide text-3xl sm:text-5xl text-plaster leading-tight font-light tracking-tight">
              {t("heading")}
            </h1>
          </div>
        </div>
      </section>

      {/* Direct Mosart-Style 4-Column Card Grid - Shifted UP */}
      <div className="-mt-4 sm:-mt-6 relative z-10">
        <ServicesShowcase heading="Hizmetlerimiz" />
      </div>

      {/* CTA Band */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#45291a] via-[#331d11] to-ink px-8 py-14 text-center text-plaster sm:px-16 border border-brass/30 shadow-2xl">
          <div className="relative z-10">
            <h2 className="font-display-wide text-3xl sm:text-4xl text-plaster font-light">
              {t("closingHeading")}
            </h2>
            <p className="font-body mx-auto mt-4 max-w-xl text-base sm:text-lg text-plaster/85 leading-relaxed font-light">
              {t("closingBody")}
            </p>
            <div className="mt-8 flex justify-center">
              <MagneticButton href="/on-kesif" variant="primary">
                {tHome("ctaBandButton")}
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
