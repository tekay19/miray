import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { ProcessStep } from "@/components/process-step";
import { Reveal } from "@/components/reveal";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.process" });
  return { title: t("title"), description: t("description") };
}

export default async function ProcessPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("process");
  const tHome = await getTranslations("home");
  const tPreAssessment = await getTranslations("preAssessment");

  const steps = t.raw("steps") as Array<{
    index: string;
    title: string;
    body: string;
  }>;

  return (
    <>
      <section className="border-b border-hairline bg-canvas">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <h1 className="font-display-wide max-w-2xl text-4xl text-ink sm:text-5xl">
            {t("heading")}
          </h1>
          <p className="font-body mt-6 max-w-xl text-lg text-mist">
            {t("intro")}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        {steps.map((step, i) => (
          <Reveal key={step.index} delay={i * 80}>
            <ProcessStep {...step} isLast={i === steps.length - 1} />
          </Reveal>
        ))}

        <Reveal
          delay={steps.length * 80 + 40}
          className="mt-12 flex flex-wrap gap-4"
        >
          <Link
            href="/on-kesif"
            className="inline-block bg-walnut px-7 py-3 text-sm tracking-[0.05em] text-plaster uppercase transition-colors hover:bg-ink"
          >
            {tHome("ctaBandButton")}
          </Link>
          <Link
            href="/randevu"
            className="inline-block border border-ink/25 px-7 py-3 text-sm tracking-[0.05em] text-ink uppercase transition-colors hover:border-ink"
          >
            {tPreAssessment("appointmentLink")}
          </Link>
        </Reveal>
      </section>
    </>
  );
}
