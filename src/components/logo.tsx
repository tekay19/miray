import { Link } from "@/i18n/navigation";

/**
 * Text lockup standing in for the studio's own logo file until it's supplied.
 * Swap the JSX below for an <Image src="/logo.svg" .../> once it lands.
 */
export function LogoMark({ tone = "dark" }: { tone?: "light" | "dark" }) {
  return (
    <span
      className={`font-display-wide flex items-baseline gap-2 transition-colors ${
        tone === "light" ? "text-plaster" : "text-ink"
      }`}
    >
      <span className="text-lg tracking-tight sm:text-xl">Miray</span>
      <span className="font-mono text-[10px] tracking-[0.25em] text-brass uppercase">
        Mimarlık
      </span>
    </span>
  );
}

// Not for use inside another <a>/<Link> — nest LogoMark there instead to avoid invalid <a> nesting.
export function Logo({ tone = "dark" }: { tone?: "light" | "dark" }) {
  return (
    <Link href="/" aria-label="Miray Mimarlık — anasayfa">
      <LogoMark tone={tone} />
    </Link>
  );
}
