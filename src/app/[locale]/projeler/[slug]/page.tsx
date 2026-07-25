import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { getProjectMeta, projects } from "@/data/projects";
import { PlanMotif } from "@/components/plan-motif";
import { TitleBlock } from "@/components/title-block";
import { PanoramaViewer } from "@/components/panorama-viewer";
import { DronePlaceholder } from "@/components/drone-placeholder";
import { Reveal } from "@/components/reveal";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};
type ProjectItem = {
  slug: string;
  title: string;
  location: string;
  year: string;
  area: string;
  category: string;
  summary: string;
  body: string;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });
  const items = t.raw("items") as ProjectItem[];
  const item = items.find((p) => p.slug === slug);
  if (!item) return {};
  return { title: `${item.title} | Miray Mimarlık`, description: item.summary };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const meta = getProjectMeta(slug);
  if (!meta) notFound();

  const t = await getTranslations("projects");
  const items = t.raw("items") as ProjectItem[];
  const item = items.find((p) => p.slug === slug);
  if (!item) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-canvas">
        <PlanMotif className="absolute inset-0 h-full w-full text-walnut/[0.06]" />
        <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <Link
            href="/projeler"
            className="font-mono text-xs tracking-[0.1em] text-mist uppercase hover:text-walnut"
          >
            ← {t("backToProjects")}
          </Link>
          <h1 className="font-display-wide mt-6 max-w-2xl text-4xl text-ink sm:text-5xl">
            {item.title}
          </h1>
          <p className="font-body mt-5 max-w-xl text-lg text-mist">
            {item.summary}
          </p>

          <TitleBlock
            className="mt-10"
            fields={[
              { label: t("specs.location"), value: item.location },
              { label: t("specs.year"), value: item.year },
              { label: t("specs.area"), value: item.area },
              { label: t("specs.category"), value: item.category },
            ]}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-body text-[0.95rem] leading-relaxed text-mist">
            {item.body}
          </p>
        </Reveal>

        {meta.isSample && (
          <Reveal
            delay={80}
            className="mt-6 max-w-2xl border-l-2 border-brass pl-4 text-sm text-mist italic"
          >
            {t("sampleNotice")}
          </Reveal>
        )}

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {meta.has360 && (
            <Reveal delay={120}>
              <PanoramaViewer
                heading={t("panorama.heading")}
                hint={t("panorama.hint")}
                note={t("panorama.note")}
              />
            </Reveal>
          )}
          {meta.hasDrone && (
            <Reveal delay={180}>
              <DronePlaceholder
                heading={t("drone.heading")}
                note={t("drone.note")}
              />
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
