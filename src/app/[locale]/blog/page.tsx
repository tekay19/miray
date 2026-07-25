import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { BLOG_POSTS, getLocalizedPost } from "@/data/blog";
import { PlanMotif } from "@/components/plan-motif";
import { Reveal } from "@/components/reveal";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.blog" });
  return { title: t("title"), description: t("description") };
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const featured = BLOG_POSTS[0];
  const featuredLocalized = getLocalizedPost(featured, locale);
  const articles = BLOG_POSTS.slice(1);

  return (
    <>
      {/* Luxury Quiet Editorial Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#3d2416] via-[#1a1815] to-ink text-plaster pt-28 pb-16 sm:pt-36 sm:pb-24">
        <PlanMotif className="absolute inset-0 h-full w-full text-plaster/[0.08]" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-brass uppercase mb-4">
            <Link href="/" className="hover:underline">{locale === "en" ? "Ana Sayfa" : "Ana Sayfa"}</Link>
            <span>/</span>
            <span>{locale === "en" ? "Blog & Guides" : "Mimari Rehber & Blog"}</span>
          </div>

          <div className="border-l-2 border-brass pl-4 sm:pl-6 max-w-3xl">
            <h1 className="font-display-wide text-3xl sm:text-5xl lg:text-6xl text-plaster leading-tight font-light tracking-tight">
              {locale === "en" ? "Architecture & Interior Design Guide" : "Mimarlık & İç Mimarlık Rehberi"}
            </h1>
            <p className="font-body mt-4 text-base sm:text-lg text-plaster/80 leading-relaxed font-light">
              {locale === "en"
                ? "Ankara interior design trends, villa designs, turnkey renovation budgeting, and timeless space ideas."
                : "Ankara iç mimarlık trendleri, villa tasarımları, anahtar teslim tadilat bütçelendirmesi ve zamansız mekan önerileri."}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article Showcase */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 -mt-12 relative z-10">
        <Reveal>
          <Link
            href={{ pathname: "/blog/[slug]", params: { slug: featured.slug } }}
            className="group grid lg:grid-cols-12 overflow-hidden border border-black/10 bg-canvas shadow-2xl hover:border-brass/60 transition-all duration-500"
          >
            <div className="lg:col-span-7 relative h-72 sm:h-96 w-full overflow-hidden bg-plaster">
              <Image
                src={featured.image}
                alt={featuredLocalized.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-60" />
              <div className="absolute top-4 left-4 rounded-full border border-brass/40 bg-ink/90 px-3.5 py-1 font-mono text-[10px] tracking-widest text-brass uppercase backdrop-blur-md">
                {locale === "en" ? "FEATURED ARTICLE" : "ÖNE ÇIKAN REHBER"}
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-canvas">
              <div>
                <div className="flex items-center gap-3 font-mono text-[11px] text-brass uppercase font-semibold">
                  <span>{featuredLocalized.category}</span>
                  <span>·</span>
                  <span>{featured.readTime[locale === "en" ? "en" : "tr"]} {locale === "en" ? "read" : "okuma"}</span>
                </div>

                <h2 className="font-display-normal mt-3 text-2xl sm:text-3xl text-ink font-light group-hover:text-walnut transition-colors leading-snug">
                  {featuredLocalized.title}
                </h2>

                <p className="font-body mt-4 text-mist text-xs sm:text-sm font-light leading-relaxed line-clamp-3">
                  {featuredLocalized.excerpt}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-black/5 pt-4 font-mono text-xs text-ink font-medium">
                <span>{locale === "en" ? "Author: " : "Yazar: "}{featured.author}</span>
                <span className="group-hover:translate-x-1.5 transition-transform text-brass text-base">→</span>
              </div>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* Main Articles Grid */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-b border-black/10 pb-4">
          <div>
            <span className="font-mono text-[10px] tracking-[0.25em] text-brass uppercase font-semibold">
              {locale === "en" ? "ALL ARTICLES & GUIDES" : "TÜM YAZILAR VE İÇERİKLER"}
            </span>
            <h2 className="font-display-wide mt-1 text-2xl sm:text-4xl text-ink font-light tracking-tight">
              {locale === "en" ? "Architectural Library" : "Mimari Kütüphane"}
            </h2>
          </div>
          <span className="font-mono text-xs text-mist">
            {locale === "en" ? `Total ${BLOG_POSTS.length} Articles` : `Toplam ${BLOG_POSTS.length} SEO Rehberi`}
          </span>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((post, i) => {
            const loc = getLocalizedPost(post, locale);
            return (
              <Reveal key={post.slug} delay={i * 80}>
                <Link
                  href={{ pathname: "/blog/[slug]", params: { slug: post.slug } }}
                  className="group flex flex-col h-full overflow-hidden border border-black/5 bg-canvas transition-all duration-500 hover:border-brass/50 hover:shadow-2xl"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-plaster">
                    <Image
                      src={post.image}
                      alt={loc.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-50" />
                    <div className="absolute top-4 right-4 rounded-full border border-brass/40 bg-canvas/90 px-3 py-1 font-mono text-[10px] tracking-widest text-brass uppercase backdrop-blur-md">
                      {loc.category}
                    </div>
                  </div>

                  <div className="flex-1 p-6 flex flex-col justify-between bg-canvas">
                    <div>
                      <div className="font-mono text-[11px] text-mist mb-2">
                        {post.date} · {post.readTime[locale === "en" ? "en" : "tr"]} {locale === "en" ? "read" : "okuma"}
                      </div>
                      <h3 className="font-display-normal text-xl text-ink font-light group-hover:text-walnut transition-colors leading-snug line-clamp-2">
                        {loc.title}
                      </h3>
                      <p className="font-body mt-3 text-xs text-mist font-light leading-relaxed line-clamp-3">
                        {loc.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-black/5 pt-4 font-mono text-xs text-ink font-medium">
                      <span>{locale === "en" ? "Read Article" : "Devamını Oku"}</span>
                      <span className="group-hover:translate-x-1.5 transition-transform text-brass">→</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
