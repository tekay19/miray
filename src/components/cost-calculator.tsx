"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { fieldClass, FieldLabel } from "@/components/form-fields";

/**
 * Illustrative placeholder rates (TRY/m²) — not confirmed real pricing.
 * Swap these for the studio's actual cost benchmarks before relying on them.
 */
const RATES = {
  mid: [8000, 12000],
  high: [12000, 18000],
  luxury: [18000, 28000],
} as const;

const SCOPE_MULTIPLIER = {
  wetAreas: 0.25,
  livingAreas: 0.45,
  fullVilla: 1,
} as const;

type Tier = keyof typeof RATES;
type Scope = keyof typeof SCOPE_MULTIPLIER;

export function CostCalculator() {
  const t = useTranslations("costCalculator");
  const locale = useLocale();
  const [area, setArea] = useState(150);
  const [scope, setScope] = useState<Scope>("livingAreas");
  const [tier, setTier] = useState<Tier>("mid");

  const [low, high] = useMemo(() => {
    const [rateLow, rateHigh] = RATES[tier];
    const multiplier = SCOPE_MULTIPLIER[scope];
    return [area * rateLow * multiplier, area * rateHigh * multiplier];
  }, [area, scope, tier]);

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-US", {
        style: "currency",
        currency: "TRY",
        maximumFractionDigits: 0,
      }),
    [locale],
  );

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-3">
        <label className="flex flex-col gap-2">
          <FieldLabel>{t("areaLabel")}</FieldLabel>
          <input
            type="number"
            min={20}
            max={2000}
            value={area}
            onChange={(e) => setArea(Number(e.target.value) || 0)}
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-2">
          <FieldLabel>{t("scopeLabel")}</FieldLabel>
          <select
            value={scope}
            onChange={(e) => setScope(e.target.value as Scope)}
            className={fieldClass}
          >
            <option value="wetAreas">{t("scopeOptions.wetAreas")}</option>
            <option value="livingAreas">{t("scopeOptions.livingAreas")}</option>
            <option value="fullVilla">{t("scopeOptions.fullVilla")}</option>
          </select>
        </label>
        <label className="flex flex-col gap-2">
          <FieldLabel>{t("tierLabel")}</FieldLabel>
          <select
            value={tier}
            onChange={(e) => setTier(e.target.value as Tier)}
            className={fieldClass}
          >
            <option value="mid">{t("tierOptions.mid")}</option>
            <option value="high">{t("tierOptions.high")}</option>
            <option value="luxury">{t("tierOptions.luxury")}</option>
          </select>
        </label>
      </div>

      <div className="mt-10 border border-hairline bg-canvas p-8 text-center">
        <span className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
          {t("resultLabel")}
        </span>
        <p className="font-display-wide mt-3 text-3xl text-ink sm:text-4xl">
          {formatter.format(low)} – {formatter.format(high)}
        </p>
      </div>

      <p className="font-body mt-6 max-w-2xl text-sm text-mist italic">
        {t("disclaimer")}
      </p>

      <Link
        href="/on-kesif"
        className="mt-6 inline-block bg-walnut px-7 py-3 text-sm tracking-[0.05em] text-plaster uppercase transition-colors hover:bg-ink"
      >
        {t("ctaButton")}
      </Link>
    </div>
  );
}
