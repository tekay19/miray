import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { PreAssessmentForm } from "@/components/pre-assessment-form";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.preAssessment" });
  return { title: t("title"), description: t("description") };
}

export default async function PreAssessmentPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("preAssessment");

  return (
    <section className="mx-auto max-w-3xl px-5 py-24 sm:px-8 sm:py-28">
      <h1 className="font-display-wide text-4xl text-ink sm:text-5xl">
        {t("heading")}
      </h1>
      <p className="font-body mt-6 text-lg text-mist">{t("intro")}</p>

      <div className="mt-12">
        <PreAssessmentForm />
      </div>

      <p className="font-body mt-8 text-sm text-mist">
        {t("appointmentCta")}{" "}
        <Link href="/randevu" className="text-ink underline hover:text-walnut">
          {t("appointmentLink")}
        </Link>
      </p>
    </section>
  );
}
