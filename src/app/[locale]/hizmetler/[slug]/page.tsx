import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { getServiceMeta, services } from "@/data/services";
import { PlanMotif } from "@/components/plan-motif";
import { Reveal } from "@/components/reveal";
import { FaqAccordion } from "@/components/faq-accordion";
import { MagneticButton } from "@/components/magnetic-button";

type Props = { params: Promise<{ locale: string; slug: string }> };
type ServiceItem = {
  slug: string;
  title: string;
  tag: string;
  cardText: string;
  audience: string;
  scope: string[];
  deliverables: string;
  longDescription?: string;
};
type ProcessStep = { index: string; title: string; body: string };
type FaqItem = { q: string; a: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    services.map((s) => ({ locale, slug: s.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "services" });
  const items = t.raw("items") as ServiceItem[];
  const item = items.find((s) => s.slug === slug);
  if (!item) return {};
  return { title: `${item.title} | Miray Mimarlık`, description: item.cardText };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const meta = getServiceMeta(slug);
  if (!meta) notFound();

  const t = await getTranslations("services");
  const tHome = await getTranslations("home");
  const tProcess = await getTranslations("process");
  const items = t.raw("items") as ServiceItem[];
  const item = items.find((s) => s.slug === slug);
  if (!item) notFound();

  const steps = tProcess.raw("steps") as ProcessStep[];
  const faq = t.raw("faq") as FaqItem[];

  return (
    <>
      {/* Luxury Dark Header Banner with 3D Blueprint Canvas */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4a2c1b] via-[#1a1815] to-ink text-plaster py-28 sm:py-36">
        <PlanMotif className="absolute inset-0 h-full w-full text-plaster/[0.08]" />
        
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <Link
            href="/hizmetler"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-brass uppercase hover:text-plaster transition-colors mb-6"
          >
            <span>←</span>
            <span>{t("backToServices")}</span>
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 border-l-2 border-brass pl-4 sm:pl-6">
              <span className="inline-block font-mono text-[10px] tracking-[0.25em] text-brass uppercase border border-brass/30 px-3 py-1 bg-brass/10 mb-3">
                {item.tag}
              </span>
              <h1 className="font-display-wide text-4xl sm:text-6xl text-plaster leading-tight">
                {item.title}
              </h1>
              <p className="font-body mt-6 text-lg sm:text-xl text-plaster/85 leading-relaxed max-w-xl">
                {item.cardText}
              </p>
            </div>

            {/* 3D Interactive Blueprint Canvas Card */}
            <div className="lg:col-span-5 perspective-1000">
              <div className="relative h-64 sm:h-72 overflow-hidden border border-brass/40 bg-ink/90 p-6 shadow-2xl transition-transform duration-500 hover:scale-105 transform-style-3d group">
                <PlanMotif className="absolute inset-0 h-full w-full text-brass/[0.15] transition-transform duration-700 group-hover:scale-110" />
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="flex justify-between items-center text-[10px] font-mono text-brass tracking-widest uppercase border-b border-brass/20 pb-2">
                    <span>Mimari Çizim & Pafta</span>
                    <span>{item.slug}</span>
                  </div>
                  <div className="text-xs font-mono text-plaster/90 bg-ink/80 p-3 border border-brass/20 backdrop-blur-md">
                    Miray Mimarlık · Detaylı Hizmet Kapsamı ve Projelendirme Standartları
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Long-form SEO Description */}
      {item.longDescription && (
        <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
          <Reveal className="space-y-5">
            {item.longDescription.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="font-body text-lg leading-relaxed text-mist"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </section>
      )}

      {/* 3D Scope, Audience & Deliverables Grid */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Target Audience Card */}
          <Reveal>
            <div className="group h-full border border-hairline bg-canvas p-8 transition-all duration-300 hover:border-brass hover:shadow-xl hover:-translate-y-1">
              <span className="font-mono text-[10px] tracking-[0.25em] text-brass uppercase font-semibold border border-brass/30 px-3 py-1 bg-brass/5">
                {t("audienceHeading")}
              </span>
              <h3 className="font-display-normal mt-4 text-2xl text-ink group-hover:text-walnut transition-colors">
                Kime Yönelik?
              </h3>
              <p className="font-body mt-4 text-[0.98rem] leading-relaxed text-mist group-hover:text-ink/80 transition-colors">
                {item.audience}
              </p>
            </div>
          </Reveal>

          {/* Scope Card */}
          <Reveal delay={100}>
            <div className="group h-full border border-hairline bg-canvas p-8 transition-all duration-300 hover:border-brass hover:shadow-xl hover:-translate-y-1">
              <span className="font-mono text-[10px] tracking-[0.25em] text-brass uppercase font-semibold border border-brass/30 px-3 py-1 bg-brass/5">
                {t("scopeHeading")}
              </span>
              <h3 className="font-display-normal mt-4 text-2xl text-ink group-hover:text-walnut transition-colors">
                Hizmet Kapsamı
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {item.scope.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 text-[0.95rem] text-ink font-mono border-b border-hairline/60 pb-2 last:border-b-0"
                  >
                    <span className="text-brass font-bold">✓</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Deliverables Card */}
        <Reveal delay={160} className="mt-8">
          <div className="group border border-hairline bg-canvas p-8 sm:p-10 transition-all duration-300 hover:border-brass hover:shadow-xl">
            <span className="font-mono text-[10px] tracking-[0.25em] text-brass uppercase font-semibold border border-brass/30 px-3 py-1 bg-brass/5">
              {t("deliverablesHeading")}
            </span>
            <h3 className="font-display-normal mt-4 text-2xl text-ink group-hover:text-walnut transition-colors">
              Teslim Edilecek Mimari Çıktılar
            </h3>
            <p className="font-body mt-4 text-[0.98rem] leading-relaxed text-ink/90 border-l-2 border-brass pl-4">
              {item.deliverables}
            </p>
          </div>
        </Reveal>
      </section>

      {/* Connected 3D Process Step Flow */}
      <section className="border-y border-hairline bg-ink text-plaster py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <span className="font-mono text-xs tracking-[0.2em] text-brass uppercase font-semibold">
              Uygulama Adımları
            </span>
            <h2 className="font-display-wide mt-2 text-3xl text-plaster sm:text-4xl">
              {t("processHeading")}
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.index} delay={i * 80}>
                <div className="group border-t-2 border-brass/60 pt-4 bg-ink/90">
                  <span className="font-mono text-xs font-bold text-brass border border-brass/40 px-2.5 py-0.5 rounded bg-brass/10">
                    {step.index}
                  </span>
                  <h3 className="font-display-normal mt-3 text-lg text-plaster group-hover:text-brass transition-colors">
                    {step.title}
                  </h3>
                  <p className="font-body mt-2 text-xs leading-relaxed text-plaster/70">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={320}>
            <Link
              href="/surec"
              className="mt-10 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-brass uppercase border-b border-brass/40 pb-1 transition-all hover:border-brass hover:text-plaster font-medium"
            >
              <span>{tHome("processCta")}</span>
              <span>→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Interactive SSS / FAQ Accordion */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Reveal>
          <div className="inline-block border-l-2 border-brass pl-3 mb-2">
            <h2 className="font-display-wide text-3xl text-ink sm:text-4xl">
              {t("faqHeading")}
            </h2>
          </div>
          <p className="font-body mt-2 text-lg text-mist">
            Bu hizmetle ilgili merak edilen tüm sorular ve detaylı yanıtları.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <FaqAccordion items={faq} />
        </Reveal>
      </section>

      {/* Magnetic Conversion CTA Band */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <Reveal className="relative overflow-hidden bg-gradient-to-br from-[#45291a] via-[#331d11] to-ink px-8 py-16 text-center text-plaster sm:px-16 border border-brass/30 shadow-2xl">
          <div className="relative z-10">
            <h2 className="font-display-wide text-3xl sm:text-5xl text-plaster">
              {item.title} Hizmeti İçin Ön Keşif Başlatın
            </h2>
            <p className="font-body mx-auto mt-4 max-w-xl text-lg text-plaster/85 leading-relaxed">
              Mekanınıza özel mimari konsept ve bütçe planlamasını birlikte yapalım.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <MagneticButton href="/on-kesif" variant="primary">
                {tHome("ctaBandButton")}
              </MagneticButton>
              <a
                href="tel:+905303445282"
                className="inline-flex items-center gap-2 border border-brass/50 bg-brass/10 px-5 py-3 font-mono text-xs tracking-widest text-brass uppercase backdrop-blur-md transition-all hover:bg-brass hover:text-ink font-semibold"
              >
                <span>📞 +90 530 344 52 82</span>
              </a>
              <a
                href="mailto:koyuncumiray@gmail.com"
                className="inline-flex items-center gap-2 border border-brass/30 bg-black/40 px-5 py-3 font-mono text-xs tracking-widest text-plaster uppercase backdrop-blur-md transition-all hover:bg-brass hover:text-ink font-semibold"
              >
                <span>✉️ koyuncumiray@gmail.com</span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
