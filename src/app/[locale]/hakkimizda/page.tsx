import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Reveal } from "@/components/reveal";
import { PlanMotif } from "@/components/plan-motif";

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

  const blocks = [
    { heading: t("philosophyHeading"), body: t("philosophyBody") },
    { heading: t("structureHeading"), body: t("structureBody") },
    { heading: t("languageHeading"), body: t("languageBody") },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-canvas">
        <PlanMotif className="absolute inset-0 h-full w-full text-walnut/[0.06]" />
        <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <h1 className="font-display-wide max-w-2xl text-4xl text-ink sm:text-5xl">
            {t("heading")}
          </h1>
          <p className="font-body mt-6 max-w-xl text-lg text-mist">
            {t("intro")}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-3">
          {blocks.map((block, i) => (
            <Reveal key={block.heading} delay={i * 100}>
              <h2 className="font-display-normal text-xl text-ink">
                {block.heading}
              </h2>
              <p className="font-body mt-3 text-[0.95rem] leading-relaxed text-mist">
                {block.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
