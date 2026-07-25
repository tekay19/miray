import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { BLOG_POSTS, getLocalizedPost } from "@/data/blog";
import { PlanMotif } from "@/components/plan-motif";
import { MagneticButton } from "@/components/magnetic-button";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    BLOG_POSTS.map((post) => ({ locale, slug: post.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: locale === "en" ? "Article Not Found" : "Blog Yazısı Bulunamadı" };
  const localized = getLocalizedPost(post, locale);

  return {
    title: `${localized.title} | Miray Mimarlık Blog`,
    description: localized.excerpt,
    keywords: localized.keywords,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();
  const localized = getLocalizedPost(post, locale);

  const related = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);
  const labels =
    locale === "en"
      ? { back: "← All Articles", author: "AUTHOR: ", read: "READ TIME: ", date: "DATE: ", tags: "TAGS: ", more: "MORE ARTICLES", allProjects: "View All Projects →", ctaEyebrow: "ARCHITECTURAL CONSULTING & RENOVATION", ctaHeading: "Let's Transform Your Space Together", ctaBody: "Have our team review your Ankara project on-site and clarify the right solution for your needs.", ctaButton: "Request a Site Visit →" }
      : { back: "← Tüm Yazılar", author: "YAZAR: ", read: "OKUMA SÜRESİ: ", date: "TARİH: ", tags: "İLGİLİ ETİKETLER: ", more: "DİĞER ÖNE ÇIKAN REHBERLER", allProjects: "Tüm Projelerimizi Gör →", ctaEyebrow: "MİMARİ DANIŞMANLIK & YENİLEME", ctaHeading: "Mekanınızı Birlikte Dönüştürelim", ctaBody: "Ankara'daki projeniz için ön keşif ekibimiz yerinde analiz yapsın, ihtiyaçlarınıza özel çözümleri netleştirsin.", ctaButton: "Ön Keşif Talep Et →" };

  return (
    <>
      {/* Article Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#3d2416] via-[#1a1815] to-ink text-plaster pt-28 pb-16 sm:pt-36 sm:pb-20">
        <PlanMotif className="absolute inset-0 h-full w-full text-plaster/[0.08]" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-brass uppercase mb-4">
            <Link href="/blog" className="hover:underline">{labels.back}</Link>
            <span>/</span>
            <span>{localized.category}</span>
          </div>

          <h1 className="font-display-wide text-3xl sm:text-5xl text-plaster leading-tight font-light tracking-tight">
            {localized.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-6 font-mono text-xs text-plaster/80 border-t border-white/10 pt-4">
            <div>
              <span className="text-brass font-medium">{labels.author}</span>
              <span>{post.author}</span>
            </div>
            <div>
              <span className="text-brass font-medium">{labels.read}</span>
              <span>{post.readTime[locale === "en" ? "en" : "tr"]}</span>
            </div>
            <div>
              <span className="text-brass font-medium">{labels.date}</span>
              <span>{post.date}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Cover Image */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8 -mt-8 relative z-10">
        <div className="relative h-[360px] sm:h-[500px] w-full overflow-hidden border border-black/10 bg-plaster shadow-2xl">
          <Image
            src={post.image}
            alt={localized.title}
            fill
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 1200px"
            priority
          />
        </div>
      </div>

      {/* Article Body & Sidebar */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          
          {/* Main Article Content Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="prose prose-lg max-w-none text-ink font-body font-light leading-relaxed">
              <div
                dangerouslySetInnerHTML={{
                  __html: localized.content
                    .replace(/## (.*)/g, '<h2 class="font-display-wide text-2xl sm:text-3xl text-ink font-light tracking-tight mt-10 mb-4 border-b border-black/10 pb-2">$1</h2>')
                    .replace(/### (.*)/g, '<h3 class="font-display-normal text-xl text-ink font-normal mt-8 mb-3">$1</h3>')
                    .replace(/\* (.*)/g, '<li class="ml-4 list-disc text-mist mb-1.5 font-light">$1</li>')
                    .replace(/\n\n/g, '<p class="mb-5 text-mist text-base sm:text-lg font-light leading-relaxed"></p>'),
                }}
              />
            </div>

            {/* Keyword Tags */}
            <div className="mt-12 border-t border-black/10 pt-6">
              <span className="font-mono text-xs text-brass uppercase font-medium">{labels.tags}</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {localized.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="font-mono text-[10px] tracking-widest text-ink uppercase bg-black/5 px-3 py-1 border border-black/5"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Call to Action Box inside Article */}
            <div className="mt-12 overflow-hidden bg-gradient-to-br from-[#45291a] via-[#331d11] to-ink p-8 text-plaster border border-brass/30 shadow-2xl">
              <span className="font-mono text-[10px] tracking-widest text-brass uppercase font-semibold">
                {labels.ctaEyebrow}
              </span>
              <h3 className="font-display-wide mt-2 text-2xl text-plaster font-light tracking-tight">
                {labels.ctaHeading}
              </h3>
              <p className="font-body mt-3 text-sm text-plaster/85 leading-relaxed font-light">
                {labels.ctaBody}
              </p>
              <div className="mt-6">
                <MagneticButton href="/on-kesif" variant="primary">
                  {labels.ctaButton}
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="sticky top-28 border border-black/5 bg-canvas p-6 shadow-md space-y-6">
              <div className="border-b border-black/5 pb-3">
                <h4 className="font-mono text-xs tracking-widest text-brass uppercase font-semibold">
                  MİRAY MİMARLIK BLOG
                </h4>
              </div>

              <div className="space-y-4">
                <span className="font-mono text-[11px] text-mist uppercase font-medium">{labels.more}</span>
                {related.map((rel) => {
                  const relLocalized = getLocalizedPost(rel, locale);
                  return (
                    <Link
                      key={rel.slug}
                      href={{ pathname: "/blog/[slug]", params: { slug: rel.slug } }}
                      className="group block border-b border-black/5 pb-3 last:border-b-0"
                    >
                      <span className="font-mono text-[10px] text-brass uppercase">{relLocalized.category}</span>
                      <h5 className="font-display-normal text-sm text-ink group-hover:text-walnut transition-colors leading-snug font-light">
                        {relLocalized.title}
                      </h5>
                    </Link>
                  );
                })}
              </div>

              <div className="border-t border-black/5 pt-4">
                <Link
                  href="/projeler"
                  className="block text-center font-mono text-xs tracking-widest text-ink uppercase border border-ink/20 py-2.5 hover:bg-ink hover:text-plaster transition-all font-medium"
                >
                  {labels.allProjects}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
