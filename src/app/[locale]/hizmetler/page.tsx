import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link, getPathname } from "@/i18n/navigation";
import { ServiceCard } from "@/components/service-card";
import { Reveal } from "@/components/reveal";
import { services as serviceMeta } from "@/data/services";

type Props = { params: Promise<{ locale: string }> };
type ServiceItem = {
  slug: string;
  title: string;
  tag: string;
  cardText: string;
};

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

  const items = t.raw("items") as ServiceItem[];
  const indexed = items.map((item, i) => ({
    ...item,
    index: String(i + 1).padStart(2, "0"),
    tier: serviceMeta.find((s) => s.slug === item.slug)?.tier ?? "specialty",
    href: getPathname({
      locale,
      href: { pathname: "/hizmetler/[slug]", params: { slug: item.slug } },
    }),
  }));

  const primary = indexed.filter((s) => s.tier === "primary");
  const specialty = indexed.filter((s) => s.tier === "specialty");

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
        <Reveal>
          <h2 className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
            {t("primaryHeading")}
          </h2>
        </Reveal>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {primary.map((service, i) => (
            <Reveal key={service.slug} delay={i * 90}>
              <ServiceCard
                href={service.href}
                index={service.index}
                tag={service.tag}
                title={service.title}
                body={service.cardText}
                large
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={100} className="mt-16">
          <h2 className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
            {t("specialtyHeading")}
          </h2>
        </Reveal>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {specialty.map((service, i) => (
            <Reveal key={service.slug} delay={i * 90}>
              <ServiceCard
                href={service.href}
                index={service.index}
                tag={service.tag}
                title={service.title}
                body={service.cardText}
              />
            </Reveal>
          ))}
        </div>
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
              href="/on-kesif"
              className="mt-8 inline-block bg-plaster px-6 py-3 text-sm tracking-[0.05em] text-ink uppercase transition-colors hover:bg-ink hover:text-plaster"
            >
              {tHome("ctaBandButton")}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
