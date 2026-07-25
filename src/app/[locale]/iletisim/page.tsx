import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ContactForm } from "@/components/contact-form";
import { TitleBlock } from "@/components/title-block";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.contact" });
  return { title: t("title"), description: t("description") };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h1 className="font-display-wide text-4xl text-ink sm:text-5xl">
            {t("heading")}
          </h1>
          <p className="font-body mt-6 max-w-md text-lg text-mist">
            {t("intro")}
          </p>

          <TitleBlock
            className="mt-10"
            fields={[
              { label: t("phoneLabel"), value: "+90 530 344 52 82" },
              { label: t("emailLabel"), value: "koyuncumiray@gmail.com" },
              { label: t("locationLabel"), value: t("locationValue") },
            ]}
          />
        </div>

        <div>
          <h2 className="font-mono text-[10px] tracking-[0.2em] text-mist uppercase">
            {t("formHeading")}
          </h2>
          <div className="mt-5">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
