import type { Metadata } from "next";
import NextLink from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Hero } from "@/components/hero";
import { StatCounterBar } from "@/components/stat-counter-bar";
import { SelectedProjects } from "@/components/selected-projects";
import { ServicesShowcase } from "@/components/services-showcase";
import { ServiceCard } from "@/components/service-card";
import { Reveal } from "@/components/reveal";
import { MagneticButton } from "@/components/magnetic-button";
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
      <StatCounterBar />

      <SelectedProjects
        locale={locale}
        items={projectItems}
        heading={t("selectedHeading")}
      />

      {/* SEO Hizmet Alanları Özeti */}
      <section className="border-y border-hairline bg-canvas py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <span className="font-mono text-[10px] tracking-[0.25em] text-brass uppercase">
              {t("seoEyebrow")}
            </span>
            <h2 className="font-display-wide mt-2 text-3xl text-ink sm:text-4xl">
              {t("seoHeading")}
            </h2>
            <p className="font-body mt-5 text-lg leading-relaxed text-mist">
              {t("seoIntro")}
            </p>
          </Reveal>

          <Reveal delay={100} className="mt-8 flex flex-wrap gap-2">
            {allServices.map((service) => (
              <NextLink
                key={service.slug}
                href={getPathname({
                  locale,
                  href: { pathname: "/hizmetler/[slug]", params: { slug: service.slug } },
                })}
                className="border border-hairline px-3 py-1.5 text-sm text-ink transition-colors hover:border-walnut hover:text-walnut"
              >
                {service.title}
              </NextLink>
            ))}
          </Reveal>
        </div>
      </section>

      <ServicesShowcase heading={t("servicesHeading")} />

      {/* Process Methodology Section */}
      <section className="border-y border-hairline bg-ink text-plaster py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-mono text-xs tracking-[0.2em] text-brass uppercase font-semibold">
              MİMARİ METODOLOJİ
            </span>
            <h2 className="font-display-wide mt-2 text-3xl text-plaster sm:text-4xl font-light">
              {t("processHeading")}
            </h2>
            <p className="font-body mt-4 text-lg text-plaster/75 leading-relaxed">
              {t("processIntro")}
            </p>
          </Reveal>

          <div className="relative mt-14 grid gap-8 sm:grid-cols-4">
            <div className="hidden sm:block absolute top-6 left-0 right-0 h-0.5 bg-gradient-to-r from-brass/60 via-brass/30 to-brass/10 z-0" />

            {steps.map((step, i) => (
              <Reveal key={step.index} delay={i * 80} className="relative z-10">
                <div className="group border-t-2 border-brass/60 pt-5 bg-ink/90 sm:border-t-0">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-brass bg-brass/10 font-mono text-xs font-bold text-brass transition-all group-hover:bg-brass group-hover:text-ink">
                      {step.index}
                    </span>
                    <span className="hidden sm:inline-block h-2 w-2 rounded-full bg-brass/50 group-hover:scale-150 transition-transform" />
                  </div>
                  <h3 className="font-display-normal mt-3 text-xl text-plaster group-hover:text-brass transition-colors">
                    {step.title}
                  </h3>
                  <p className="font-body mt-2 text-sm leading-relaxed text-plaster/70">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={320}>
            <Link
              href="/surec"
              className="mt-12 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-brass uppercase border-b border-brass/40 pb-1 transition-all hover:border-brass hover:text-plaster font-medium"
            >
              <span>Detaylı Proje Yaşam Döngüsü</span>
              <span>→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Final Conversion CTA Band */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <Reveal className="relative overflow-hidden bg-gradient-to-br from-[#45291a] via-[#331d11] to-ink px-8 py-16 text-center text-plaster sm:px-16 border border-brass/30 shadow-2xl">
          <div className="relative z-10">
            <h2 className="font-display-wide text-3xl sm:text-5xl text-plaster font-light">
              {t("ctaBandHeading")}
            </h2>
            <p className="font-body mx-auto mt-5 max-w-xl text-lg text-plaster/85 leading-relaxed">
              {t("ctaBandBody")}
            </p>

            <div className="mt-9 flex justify-center">
              <MagneticButton href="/on-kesif" variant="primary">
                {t("ctaBandButton")}
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
