import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { ServiceCard } from "@/components/service-card";
import { serviceIcons } from "@/components/service-icons";
import { Reveal } from "@/components/reveal";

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
  const tCalculator = await getTranslations("costCalculator");

  const services = t.raw("items") as Array<{
    title: string;
    body: string;
    tag: string;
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
        <div className="grid gap-5 sm:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 90}>
              <ServiceCard {...service} icon={serviceIcons[i]} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-6 border border-hairline bg-canvas p-8 sm:flex-row sm:items-center">
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
              {tCalculator("heading")}
            </span>
            <p className="font-body mt-2 max-w-md text-mist">
              {tCalculator("intro")}
            </p>
          </div>
          <Link
            href="/maliyet-hesaplama"
            className="shrink-0 border border-ink px-6 py-3 text-sm tracking-[0.05em] text-ink uppercase transition-colors hover:bg-ink hover:text-plaster"
          >
            {tCalculator("linkLabel")}
          </Link>
        </Reveal>
      </section>

      <section className="bg-walnut text-plaster">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-display-wide text-3xl sm:text-4xl">
              {t("closingHeading")}
            </h2>
            <p className="font-body mt-4 text-lg text-plaster/80">
              {t("closingBody")}
            </p>
            <Link
              href="/surec"
              className="mt-8 inline-block bg-plaster px-6 py-3 text-sm tracking-[0.05em] text-ink uppercase transition-colors hover:bg-ink hover:text-plaster"
            >
              {tHome("processCta")}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
