"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useParams } from "next/navigation";

export function LocaleSwitcher({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const t = useTranslations("localeSwitcher");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const isLight = tone === "light";

  return (
    <div
      className={`flex items-center font-mono text-xs tracking-[0.1em] uppercase ${className}`}
    >
      {routing.locales.map((loc, i) => (
        <button
          key={loc}
          type="button"
          onClick={() =>
            router.replace(
              // @ts-expect-error -- pathname is a dynamic union across locales
              { pathname, params },
              { locale: loc },
            )
          }
          aria-current={loc === locale}
          className={`px-2 py-1 transition-colors ${
            loc === locale
              ? isLight
                ? "text-plaster"
                : "text-ink"
              : isLight
                ? "text-plaster/60 hover:text-plaster"
                : "text-mist hover:text-ink"
          } ${i > 0 ? (isLight ? "border-l border-plaster/30" : "border-l border-hairline") : ""}`}
        >
          {t(loc)}
        </button>
      ))}
    </div>
  );
}
