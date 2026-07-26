import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link, getPathname } from "@/i18n/navigation";
import { ProjectFilterGrid, FilterableProject } from "@/components/project-filter-grid";
import { Reveal } from "@/components/reveal";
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
  const tNav = await getTranslations("nav");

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
      {/* Direct header — no decorative banner, straight to the content */}
      <section className="border-b border-hairline bg-canvas pt-24 pb-10 sm:pt-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-mist uppercase">
            <Link href="/" className="hover:text-ink transition-colors">{tNav("home")}</Link>
            <span>/</span>
            <span>{tNav("projects")}</span>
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
