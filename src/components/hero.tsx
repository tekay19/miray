import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PlanMotif } from "@/components/plan-motif";
import { TitleBlock } from "@/components/title-block";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative overflow-hidden bg-canvas text-ink">
      <PlanMotif className="absolute inset-0 h-full w-full text-walnut/[0.06]" />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-between px-5 pt-16 pb-8 sm:px-8 sm:pt-24">
        <div
          className="animate-hero-in max-w-3xl"
          style={{ animationDelay: "80ms" }}
        >
          <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase">
            {t("eyebrow")}
          </p>
          <h1 className="font-display-wide mt-6 text-[2.75rem] leading-[1.05] text-ink sm:text-6xl lg:text-7xl">
            {t("headline")}
          </h1>
          <p className="font-body mt-6 max-w-xl text-lg text-mist sm:text-xl">
            {t("subhead")}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/on-kesif"
              className="bg-walnut px-6 py-3 text-sm tracking-[0.05em] text-plaster uppercase transition-colors hover:bg-ink"
            >
              {t("ctaPrimary")}
            </Link>
            <Link
              href="/surec"
              className="border border-ink/25 px-6 py-3 text-sm tracking-[0.05em] text-ink uppercase transition-colors hover:border-ink"
            >
              {t("ctaSecondary")}
            </Link>
          </div>
        </div>

        <div
          className="animate-hero-in mt-16"
          style={{ animationDelay: "220ms" }}
        >
          <TitleBlock
            tone="light"
            fields={[
              { label: t("plateLabel"), value: t("plateValue") },
              { label: "Konum", value: t("plateLocation") },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
