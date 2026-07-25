import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/reveal";
import { PlanMotif } from "@/components/plan-motif";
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

  const blocks = [
    { index: "01", heading: t("philosophyHeading"), body: t("philosophyBody") },
    { index: "02", heading: t("structureHeading"), body: t("structureBody") },
    { index: "03", heading: t("languageHeading"), body: t("languageBody") },
  ];

  return (
    <>
      {/* Editorial Studio Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4a2c1b] via-[#1a1815] to-ink text-plaster py-28 sm:py-36">
        <PlanMotif className="absolute inset-0 h-full w-full text-plaster/[0.08]" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-brass uppercase mb-4">
            <Link href="/" className="hover:underline">Ana Sayfa</Link>
            <span>/</span>
            <span>Atölye Manifestosu</span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 border-l-2 border-brass pl-4 sm:pl-6">
              <span className="font-mono text-[10px] tracking-[0.25em] text-brass uppercase border border-brass/30 px-3 py-1 bg-brass/10 mb-3 inline-block">
                ATÖLİYE MİMARİ MANİFESTOSU · MIRAY STUDIO
              </span>
              <h1 className="font-display-wide text-4xl sm:text-6xl text-plaster leading-tight font-light">
                {t("heading")}
              </h1>
              <p className="font-body mt-6 text-lg sm:text-xl text-plaster/85 leading-relaxed">
                Mekanın ışık, malzeme ve strüktürle kurduğu özgün diyaloğu biçimlendiriyoruz. Her detay; işlevsel gereksinimlerin ve estetik kaygıların hassas bir sentezidir.
              </p>
            </div>

            {/* Technical Metadata Tag */}
            <div className="lg:col-span-4 border border-brass/30 bg-ink/80 p-4 backdrop-blur-md font-mono text-xs text-plaster/90 space-y-2">
              <div className="text-[10px] text-brass tracking-widest uppercase font-semibold">STÜDYO KİMLİĞİ</div>
              <div>KURULUŞ: <span className="text-brass">MİRAY MİMARLIK</span></div>
              <div>YAKLAŞIM: <span className="text-brass font-semibold">Zamansız & Bağlamsal</span></div>
              <div>DİL: <span className="text-brass">Türkçe · English</span></div>
            </div>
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
