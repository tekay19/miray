import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link, getPathname } from "@/i18n/navigation";
import { ProjectFilterGrid, FilterableProject } from "@/components/project-filter-grid";
import { Reveal } from "@/components/reveal";
import { PlanMotif } from "@/components/plan-motif";
import { MagneticButton } from "@/components/magnetic-button";

type Props = { params: Promise<{ locale: string }> };
type ProjectItem = {
  slug: string;
  title: string;
  location: string;
  year: string;
  area: string;
  category: string;
  image?: string;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.projects" });
  return { title: t("title"), description: t("description") };
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const tHome = await getTranslations("home");

  const items = t.raw("items") as ProjectItem[];
  const filterableItems: FilterableProject[] = items.map((item) => ({
    ...item,
    href: getPathname({
      locale,
      href: { pathname: "/projeler/[slug]", params: { slug: item.slug } },
    }),
  }));

  return (
    <>
      {/* Luxury Dark Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4a2c1b] via-[#1a1815] to-ink text-plaster py-28 sm:py-36">
        <PlanMotif className="absolute inset-0 h-full w-full text-plaster/[0.08]" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-brass uppercase mb-4">
            <Link href="/" className="hover:underline">Ana Sayfa</Link>
            <span>/</span>
            <span>Mimari Proje Portfolyosu</span>
          </div>

          <div className="border-l-2 border-brass pl-4 sm:pl-6 max-w-3xl">
            <h1 className="font-display-wide text-4xl sm:text-6xl text-plaster leading-tight font-light">
              {t("heading")}
            </h1>
            <p className="font-body mt-6 text-lg sm:text-xl text-plaster/85 leading-relaxed">
              {t("intro")}
            </p>
          </div>
        </div>
      </section>

      {/* Tabbed Interactive Projects Grid */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Reveal>
          <ProjectFilterGrid items={filterableItems} />
        </Reveal>
      </section>

      {/* CTA Band */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <Reveal className="relative overflow-hidden bg-gradient-to-br from-[#45291a] via-[#331d11] to-ink px-8 py-16 text-center text-plaster sm:px-16 border border-brass/30 shadow-2xl">
          <div className="relative z-10">
            <h2 className="font-display-wide text-3xl sm:text-4xl text-plaster font-light">
              Sizin Projenizi De Hayata Geçirelim
            </h2>
            <p className="font-body mx-auto mt-4 max-w-xl text-lg text-plaster/85 leading-relaxed">
              Hayalinizdeki mekanı özgün ve nitelikli mimari detaylarla tasarlıyoruz.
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
