import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";

type Props = { params: Promise<{ locale: string }> };
type ProjectItem = {
  slug: string;
  title: string;
  location: string;
  year: string;
  area: string;
  category: string;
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

  const items = t.raw("items") as ProjectItem[];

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
          <p className="font-body mt-4 max-w-xl border-l-2 border-brass pl-4 text-sm text-mist italic">
            {t("sampleNotice")}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.slug} delay={i * 90}>
              <ProjectCard
                href={getPathname({
                  locale,
                  href: { pathname: "/projeler/[slug]", params: { slug: item.slug } },
                })}
                title={item.title}
                location={item.location}
                year={item.year}
                area={item.area}
                category={item.category}
              />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
