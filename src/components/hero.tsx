import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PlanMotif } from "@/components/plan-motif";
import { TitleBlock } from "@/components/title-block";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative h-[90svh] min-h-[600px] w-full overflow-hidden">
      <div className="animate-hero-zoom absolute inset-0 bg-gradient-to-b from-[#7c5b3f] via-[#4f3324] to-ink">
        <PlanMotif className="absolute inset-0 h-full w-full text-plaster/[0.09]" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-ink/10" />

      <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-between px-5 pt-28 pb-10 sm:px-8 sm:pt-32">
        <div
          className="animate-hero-in max-w-3xl"
          style={{ animationDelay: "80ms" }}
        >
          <p className="font-mono text-xs tracking-[0.25em] text-brass uppercase">
            {t("eyebrow")}
          </p>
          <h1 className="font-display-wide mt-6 text-[2.75rem] leading-[1.05] text-plaster sm:text-6xl lg:text-7xl">
            {t("headline")}
          </h1>
          <p className="font-body mt-6 max-w-xl text-lg text-plaster/80 sm:text-xl">
            {t("subhead")}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/on-kesif"
              className="bg-brass px-6 py-3 text-sm tracking-[0.05em] text-ink uppercase transition-colors hover:bg-plaster"
            >
              {t("ctaPrimary")}
            </Link>
            <Link
              href="/surec"
              className="border border-plaster/40 px-6 py-3 text-sm tracking-[0.05em] text-plaster uppercase transition-colors hover:border-plaster"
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
            tone="dark"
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
