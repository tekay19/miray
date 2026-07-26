import { getTranslations } from "next-intl/server";

/**
 * Classic boxed architect contact card for detail-page sidebars (service &
 * project pages) — not fixed/global; caller places it in a left column.
 */
export async function ArchitectContactCard({ className = "" }: { className?: string }) {
  const t = await getTranslations("nav");
  return (
    <div
      className={`border border-hairline bg-canvas px-6 py-6 shadow-sm ${className}`}
    >
      <span className="font-mono text-[10px] tracking-[0.15em] text-brass uppercase">
        {t("architectLabel")}
      </span>
      <p className="font-display-normal mt-1 text-lg text-ink">
        Miray Koyuncu
      </p>
      <div className="mt-4 flex flex-col gap-2 border-t border-hairline pt-4 font-mono text-xs">
        <a
          href="tel:+905303445282"
          className="text-ink transition-colors hover:text-walnut"
        >
          +90 530 344 52 82
        </a>
        <a
          href="mailto:koyuncumiray@gmail.com"
          className="text-mist transition-colors hover:text-walnut"
        >
          koyuncumiray@gmail.com
        </a>
      </div>
    </div>
  );
}
