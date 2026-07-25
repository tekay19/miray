import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { getServiceMeta, services } from "@/data/services";
import { PlanMotif } from "@/components/plan-motif";
import { Reveal } from "@/components/reveal";

type Props = { params: Promise<{ locale: string; slug: string }> };
type ServiceItem = {
  slug: string;
  title: string;
  tag: string;
  cardText: string;
  audience: string;
  scope: string[];
  deliverables: string;
};
type ProcessStep = { index: string; title: string; body: string };
type FaqItem = { q: string; a: string };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    services.map((s) => ({ locale, slug: s.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "services" });
  const items = t.raw("items") as ServiceItem[];
  const item = items.find((s) => s.slug === slug);
  if (!item) return {};
  return { title: `${item.title} | Miray Mimarlık`, description: item.cardText };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const meta = getServiceMeta(slug);
  if (!meta) notFound();

  const t = await getTranslations("services");
  const tHome = await getTranslations("home");
  const tProcess = await getTranslations("process");
  const items = t.raw("items") as ServiceItem[];
  const item = items.find((s) => s.slug === slug);
  if (!item) notFound();

  const steps = tProcess.raw("steps") as ProcessStep[];
  const faq = t.raw("faq") as FaqItem[];

  return (
    <>
      <section className="relative overflow-hidden bg-canvas">
        <PlanMotif className="absolute inset-0 h-full w-full text-walnut/[0.06]" />
        <div className="relative mx-auto max-w-4xl px-5 py-24 sm:px-8 sm:py-28">
          <Link
            href="/hizmetler"
            className="font-mono text-xs tracking-[0.1em] text-mist uppercase hover:text-walnut"
          >
            ← {t("backToServices")}
          </Link>
          <span className="mt-6 block font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
            {item.tag}
          </span>
          <h1 className="font-display-wide mt-3 max-w-2xl text-4xl text-ink sm:text-5xl">
            {item.title}
          </h1>
          <p className="font-body mt-6 max-w-xl text-lg text-mist">
            {item.cardText}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2">
          <Reveal>
            <h2 className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
              {t("audienceHeading")}
            </h2>
            <p className="font-body mt-4 text-[0.95rem] leading-relaxed text-mist">
              {item.audience}
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
              {t("scopeHeading")}
            </h2>
            <ul className="mt-4 flex flex-col gap-2">
              {item.scope.map((line) => (
                <li
                  key={line}
                  className="border-t border-hairline pt-2 text-[0.95rem] text-ink first:border-t-0 first:pt-0"
                >
                  {line}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={160} className="mt-12 border-t border-hairline pt-8">
          <h2 className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
            {t("deliverablesHeading")}
          </h2>
          <p className="font-body mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-ink">
            {item.deliverables}
          </p>
        </Reveal>
      </section>

      <section className="border-y border-hairline bg-canvas">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
          <Reveal>
            <h2 className="font-display-wide text-2xl text-ink sm:text-3xl">
              {t("processHeading")}
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.index} delay={i * 70}>
                <div className="border-t border-hairline pt-3">
                  <span className="font-mono text-xs text-brass">
                    {step.index}
                  </span>
                  <h3 className="font-display-normal mt-1 text-base text-ink">
                    {step.title}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={320}>
            <Link
              href="/surec"
              className="mt-6 inline-block border-b border-ink pb-0.5 text-sm text-ink transition-colors hover:border-walnut hover:text-walnut"
            >
              {tHome("processCta")} →
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
        <Reveal className="border border-hairline bg-canvas p-8">
          <h2 className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
            {t("relatedHeading")}
          </h2>
          <p className="font-body mt-3 text-[0.95rem] text-mist">
            {t("relatedBody")}
          </p>
          <Link
            href="/projeler"
            className="mt-5 inline-block border-b border-ink pb-0.5 text-sm text-ink transition-colors hover:border-walnut hover:text-walnut"
          >
            {t("relatedCta")} →
          </Link>
        </Reveal>

        <Reveal delay={100} className="mt-16">
          <h2 className="font-display-wide text-2xl text-ink sm:text-3xl">
            {t("faqHeading")}
          </h2>
          <div className="mt-6 flex flex-col">
            {faq.map((entry, i) => (
              <div
                key={entry.q}
                className={`py-5 ${i > 0 ? "border-t border-hairline" : ""}`}
              >
                <h3 className="font-display-normal text-lg text-ink">
                  {entry.q}
                </h3>
                <p className="font-body mt-2 text-[0.95rem] leading-relaxed text-mist">
                  {entry.a}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-walnut text-plaster">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8">
          <Reveal>
            <Link
              href="/on-kesif"
              className="inline-block bg-plaster px-7 py-3 text-sm tracking-[0.05em] text-ink uppercase transition-colors hover:bg-ink hover:text-plaster"
            >
              {tHome("ctaBandButton")}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
