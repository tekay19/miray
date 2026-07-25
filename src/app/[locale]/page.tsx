import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Hero } from "@/components/hero";
import { SelectedProjects } from "@/components/selected-projects";
import { ServiceCard } from "@/components/service-card";
import { PlanMotif } from "@/components/plan-motif";
import { Reveal } from "@/components/reveal";
import { services as serviceMeta } from "@/data/services";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });
  return { title: t("title"), description: t("description") };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("home");
  const tServices = await getTranslations("services");
  const tProcess = await getTranslations("process");
  const tProjects = await getTranslations("projects");
  const tAbout = await getTranslations("about");

  const allServices = tServices.raw("items") as Array<{
    slug: string;
    title: string;
    tag: string;
    cardText: string;
  }>;
  const primaryServices = allServices
    .map((service, i) => ({
      ...service,
      index: String(i + 1).padStart(2, "0"),
      tier: serviceMeta.find((s) => s.slug === service.slug)?.tier,
      href: getPathname({
        locale,
        href: { pathname: "/hizmetler/[slug]", params: { slug: service.slug } },
      }),
    }))
    .filter((s) => s.tier === "primary");
  const steps = tProcess.raw("steps") as Array<{
    index: string;
    title: string;
    body: string;
  }>;
  const projectItems = tProjects.raw("items") as Array<{
    slug: string;
    title: string;
    location: string;
    year: string;
    category: string;
  }>;

  return (
    <>
      <Hero />

      <SelectedProjects
        locale={locale}
        featured={projectItems[0]}
        heading={t("selectedHeading")}
        intro={t("selectedIntro")}
        archiveBadge={t("archiveBadge")}
        archiveNote={t("archiveNote")}
      />

      <section className="border-y border-hairline bg-canvas">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-2 md:items-center">
          <Reveal>
            <h2 className="font-display-wide text-3xl text-ink sm:text-4xl">
              {t("approachHeading")}
            </h2>
            <p className="font-body mt-5 text-lg text-mist italic">
              {tAbout("philosophyBody")}
            </p>
            <Link
              href="/hakkimizda"
              className="mt-6 inline-block border-b border-ink pb-0.5 text-sm text-ink transition-colors hover:border-walnut hover:text-walnut"
            >
              {tAbout("heading")} →
            </Link>
          </Reveal>
          <Reveal variant="mask" delay={100}>
            <div className="relative h-64 overflow-hidden border border-hairline bg-plaster sm:h-80">
              <PlanMotif className="absolute inset-0 h-full w-full text-walnut/[0.08]" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="font-display-wide text-3xl text-ink sm:text-4xl">
            {t("servicesHeading")}
          </h2>
          <p className="font-body mt-4 text-lg text-mist">
            {t("servicesIntro")}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {primaryServices.map((service, i) => (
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

        <Reveal delay={280}>
          <Link
            href="/hizmetler"
            className="mt-10 inline-block border-b border-ink pb-0.5 text-sm text-ink transition-colors hover:border-walnut hover:text-walnut"
          >
            {t("servicesCta")} →
          </Link>
        </Reveal>
      </section>

      <section className="border-y border-hairline bg-canvas">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-display-wide text-3xl text-ink sm:text-4xl">
              {t("processHeading")}
            </h2>
            <p className="font-body mt-4 text-lg text-mist">
              {t("processIntro")}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-8 sm:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.index} delay={i * 70}>
                <div className="border-t border-hairline pt-4">
                  <span className="font-mono text-xs text-brass">
                    {step.index}
                  </span>
                  <h3 className="font-display-normal mt-1 text-lg text-ink">
                    {step.title}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={320}>
            <Link
              href="/surec"
              className="mt-8 inline-block border-b border-ink pb-0.5 text-sm text-ink transition-colors hover:border-walnut hover:text-walnut"
            >
              {t("processCta")} →
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Reveal className="relative overflow-hidden border border-hairline bg-canvas px-8 py-20 text-center sm:px-16">
          <PlanMotif className="absolute inset-0 h-full w-full text-walnut/[0.05]" />
          <div className="relative">
            <span className="font-mono text-[10px] tracking-[0.25em] text-brass uppercase">
              {t("galleryBadge")}
            </span>
            <h2 className="font-display-wide mx-auto mt-5 max-w-2xl text-3xl text-ink sm:text-4xl">
              {t("galleryHeading")}
            </h2>
            <p className="font-body mx-auto mt-4 max-w-xl text-lg text-mist">
              {t("galleryBody")}
            </p>
            <Link
              href="/projeler"
              className="mt-8 inline-block border border-ink/25 px-6 py-3 text-sm tracking-[0.05em] text-ink uppercase transition-colors hover:border-ink"
            >
              {t("galleryCta")}
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Reveal className="bg-walnut px-8 py-14 text-center text-plaster sm:px-16">
          <h2 className="font-display-wide text-3xl sm:text-4xl">
            {t("ctaBandHeading")}
          </h2>
          <p className="font-body mx-auto mt-4 max-w-xl text-lg text-plaster/80">
            {t("ctaBandBody")}
          </p>
          <Link
            href="/on-kesif"
            className="mt-8 inline-block bg-plaster px-7 py-3 text-sm tracking-[0.05em] text-ink uppercase transition-colors hover:bg-ink hover:text-plaster"
          >
            {t("ctaBandButton")}
          </Link>
        </Reveal>
      </section>
    </>
  );
}
