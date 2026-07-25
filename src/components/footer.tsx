import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/logo";
import { LocaleSwitcher } from "@/components/locale-switcher";

const links = [
  { href: "/", key: "home" },
  { href: "/hakkimizda", key: "about" },
  { href: "/hizmetler", key: "services" },
  { href: "/projeler", key: "projects" },
  { href: "/surec", key: "process" },
  { href: "/iletisim", key: "contact" },
] as const;

const tools = [
  { href: "/on-kesif", key: "preAssessment" },
  { href: "/maliyet-hesaplama", key: "costCalculator" },
  { href: "/randevu", key: "appointment" },
] as const;

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tTools = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="font-body mt-4 max-w-xs text-sm text-mist italic">
              {t("tagline")}
            </p>
          </div>

          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-mist uppercase">
              {t("navHeading")}
            </div>
            <nav className="mt-3 flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  className="text-sm text-ink transition-colors hover:text-walnut"
                >
                  {tNav(link.key)}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-mist uppercase">
              {t("toolsHeading")}
            </div>
            <nav className="mt-3 flex flex-col gap-2">
              {tools.map((tool) => (
                <Link
                  key={tool.key}
                  href={tool.href}
                  className="text-sm text-ink transition-colors hover:text-walnut"
                >
                  {tTools(`${tool.key}.heading`)}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-mist uppercase">
              {t("contactHeading")}
            </div>
            <div className="mt-3 flex flex-col gap-2 font-mono text-sm text-ink">
              <a
                href="tel:+905303445282"
                className="transition-colors hover:text-walnut"
              >
                +90 530 344 52 82
              </a>
              <a
                href="mailto:koyuncumiray@gmail.com"
                className="transition-colors hover:text-walnut"
              >
                koyuncumiray@gmail.com
              </a>
              <span className="text-mist">Ankara, Türkiye</span>
            </div>
            <div className="mt-5">
              <div className="font-mono text-[10px] tracking-[0.2em] text-mist uppercase">
                {t("languageHeading")}
              </div>
              <LocaleSwitcher className="mt-2 -ml-2" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-hairline pt-6 font-mono text-[11px] text-mist sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} Miray Mimarlık. {t("rights")}
          </span>
          <span>Ankara, Türkiye</span>
        </div>
      </div>
    </footer>
  );
}
