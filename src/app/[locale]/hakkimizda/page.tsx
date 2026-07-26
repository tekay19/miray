import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/reveal";
import { MagneticButton } from "@/components/magnetic-button";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.about" });
  return { title: t("title"), description: t("description") };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const tHome = await getTranslations("home");
  const tNav = await getTranslations("nav");

  const blocks = [
    { index: "01", heading: t("philosophyHeading"), body: t("philosophyBody") },
    { index: "02", heading: t("structureHeading"), body: t("structureBody") },
    { index: "03", heading: t("languageHeading"), body: t("languageBody") },
  ];

  return (
    <>
      {/* Direct header — no decorative banner, straight to the content */}
      <section className="border-b border-hairline bg-canvas pt-24 pb-10 sm:pt-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-mist uppercase">
            <Link href="/" className="hover:text-ink transition-colors">{tNav("home")}</Link>
            <span>/</span>
            <span>{tNav("about")}</span>
          </div>

          <div className="mt-5 max-w-3xl">
            <h1 className="font-display-wide text-3xl sm:text-5xl text-ink font-light tracking-tight">
              {t("heading")}
            </h1>
            <p className="font-body mt-4 text-lg text-mist leading-relaxed">
              {t("intro")}
            </p>
          </div>
        </div>
      </section>

      {/* Editorial 3D Value & Philosophy Grid */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-3">
          {blocks.map((block, i) => (
            <Reveal key={block.heading} delay={i * 100}>
              <div className="group border border-hairline bg-canvas p-8 transition-all duration-300 hover:border-brass hover:shadow-2xl hover:-translate-y-1.5 h-full flex flex-col justify-between">
                <div>
                  <h2 className="font-display-normal mt-2 text-2xl text-ink group-hover:text-walnut transition-colors font-light">
                    {block.heading}
                  </h2>
                  <p className="font-body mt-4 text-[0.98rem] leading-relaxed text-mist group-hover:text-ink/80 transition-colors">
                    {block.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Studio Quote Band */}
      <section className="border-y border-hairline bg-canvas/90 py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <Reveal>
            <span className="font-mono text-xs text-brass tracking-[0.25em] uppercase font-semibold">ATÖLİYE DİĞER VİZYONU</span>
            <p className="font-display-wide mt-4 text-2xl sm:text-4xl text-ink font-light leading-snug">
              &ldquo;Mimarlık; sadece duvar inşa etmek değil, yaşam biçimlerini ve mekan algısını yeniden tanımlamaktır.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* Conversion CTA Band */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <Reveal className="relative overflow-hidden bg-gradient-to-br from-[#45291a] via-[#331d11] to-ink px-8 py-16 text-center text-plaster sm:px-16 border border-brass/30 shadow-2xl">
          <div className="relative z-10">
            <h2 className="font-display-wide text-3xl sm:text-4xl text-plaster font-light">
              Projeleriniz İçin Mimari Danışmanlık Alın
            </h2>
            <p className="font-body mx-auto mt-4 max-w-xl text-lg text-plaster/85 leading-relaxed">
              Mekanınıza özel konsept geliştirme ve bütçelendirme için ilk adımı atın.
            </p>
            <div className="mt-8 flex justify-center">
              <MagneticButton href="/on-kesif" variant="primary">
                {tHome("ctaBandButton")}
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
