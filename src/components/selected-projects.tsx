import Link from "next/link";
import { getPathname } from "@/i18n/navigation";
import { PlanMotif } from "@/components/plan-motif";
import { Reveal } from "@/components/reveal";

type FeaturedItem = {
  slug: string;
  title: string;
  location: string;
  year: string;
  category: string;
};

function ArchiveTile({
  badge,
  note,
  href,
  delay,
}: {
  badge: string;
  note: string;
  href: string;
  delay: number;
}) {
  return (
    <Reveal variant="mask" delay={delay}>
      <Link
        href={href}
        className="group block h-full border border-hairline bg-canvas"
      >
        <div className="relative flex h-40 items-center justify-center overflow-hidden bg-plaster lg:h-full lg:min-h-[190px]">
          <PlanMotif className="absolute inset-0 h-full w-full text-walnut/[0.07] transition-transform duration-700 group-hover:scale-105" />
          <span className="relative font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
            {badge}
          </span>
        </div>
        <div className="border-t border-hairline px-4 py-3">
          <p className="font-mono text-xs text-mist">{note}</p>
        </div>
      </Link>
    </Reveal>
  );
}

export function SelectedProjects({
  locale,
  featured,
  heading,
  intro,
  archiveBadge,
  archiveNote,
}: {
  locale: string;
  featured: FeaturedItem;
  heading: string;
  intro: string;
  archiveBadge: string;
  archiveNote: string;
}) {
  const featuredHref = getPathname({
    locale,
    href: { pathname: "/projeler/[slug]", params: { slug: featured.slug } },
  });
  const galleryHref = getPathname({ locale, href: "/projeler" });

  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <Reveal className="max-w-2xl">
        <h2 className="font-display-wide text-3xl text-ink sm:text-4xl">
          {heading}
        </h2>
        <p className="font-body mt-4 text-lg text-mist">{intro}</p>
      </Reveal>

      <div className="mt-10 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
        <Reveal variant="mask" className="lg:col-span-2 lg:row-span-2">
          <Link
            href={featuredHref}
            className="group block h-full border border-hairline bg-canvas"
          >
            <div className="relative h-72 overflow-hidden bg-plaster sm:h-full sm:min-h-[400px]">
              <PlanMotif className="absolute inset-0 h-full w-full text-walnut/[0.09] transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="border-t border-hairline p-5">
              <span className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
                {featured.category}
              </span>
              <h3 className="font-display-normal mt-2 text-xl text-ink">
                {featured.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-mist">
                {featured.location} · {featured.year}
              </p>
            </div>
          </Link>
        </Reveal>

        <ArchiveTile
          badge={archiveBadge}
          note={archiveNote}
          href={galleryHref}
          delay={100}
        />
        <ArchiveTile
          badge={archiveBadge}
          note={archiveNote}
          href={galleryHref}
          delay={180}
        />
      </div>
    </section>
  );
}
