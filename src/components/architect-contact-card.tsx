/**
 * Persistent architect contact card, fixed to the left edge of the viewport.
 * Desktop-only — on mobile the same details already live in the footer.
 */
export function ArchitectContactCard() {
  return (
    <div className="fixed top-1/2 left-0 z-30 hidden -translate-y-1/2 lg:block">
      <div className="border-y border-r border-hairline bg-canvas/95 px-4 py-3 shadow-md backdrop-blur-sm">
        <span className="font-mono text-[10px] tracking-[0.15em] text-brass uppercase">
          Mimar
        </span>
        <p className="font-display-normal mt-0.5 text-sm text-ink">
          Miray Koyuncu
        </p>
        <div className="mt-2 flex flex-col gap-1 font-mono text-xs">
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
    </div>
  );
}
