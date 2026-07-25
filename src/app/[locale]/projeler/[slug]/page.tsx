import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getProjectMeta, projects } from "@/data/projects";
import { ProjectGalleryHero } from "@/components/project-gallery-hero";
import { Reveal } from "@/components/reveal";
import { Link } from "@/i18n/navigation";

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
  image?: string;
  gallery?: string[];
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
  const item = (t.raw("items") as ProjectItem[]).find((p) => p.slug === slug);
  if (!item) notFound();

  const imagesList =
    item.gallery && item.gallery.length > 0
      ? item.gallery
      : item.image
        ? [item.image]
        : [];

  return (
    <>
      <ProjectGalleryHero
        title={item.title}
        category={item.category}
        year={item.year}
        location={item.location}
        area={item.area}
        images={imagesList}
        backLabel={t("backToProjects")}
        specLabels={{
          location: t("specs.location"),
          year: t("specs.year"),
          area: t("specs.area"),
          category: t("specs.category"),
        }}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-body text-lg leading-relaxed text-mist">
            {item.summary}
          </p>
          <p className="font-body mt-4 text-[0.95rem] leading-relaxed text-ink">
            {item.body}
          </p>
        </Reveal>

        {imagesList.length > 1 && (
          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {imagesList.slice(1).map((img, i) => (
              <Reveal key={img} delay={i * 60}>
                <div className="relative h-56 overflow-hidden border border-hairline bg-plaster">
                  <Image
                    src={img}
                    alt={`${item.title} — ${i + 2}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={100} className="mt-16 bg-walnut px-8 py-14 text-center text-plaster">
          <h2 className="font-display-wide text-2xl sm:text-3xl">
            {t("ctaHeading")}
          </h2>
          <Link
            href="/on-kesif"
            className="mt-6 inline-block bg-plaster px-7 py-3 text-sm tracking-[0.05em] text-ink uppercase transition-colors hover:bg-ink hover:text-plaster"
          >
            {t("ctaButton")}
          </Link>
        </Reveal>
      </section>
    </>
  );
}
