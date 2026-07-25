import type { Metadata } from "next";
import { Archivo, Newsreader, IBM_Plex_Mono } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ChatWidget } from "@/components/chat-widget";
import { ArchitectContactCard } from "@/components/architect-contact-card";
import { FloatingCta } from "@/components/floating-cta";
import { CursorFollower } from "@/components/cursor-follower";
import { ScrollRailIndicator } from "@/components/scroll-rail-indicator";
import "../globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  axes: ["wdth"],
});

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  style: ["normal", "italic"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    template: "%s",
    default: "Miray Mimarlık",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${archivo.variable} ${newsreader.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-plaster text-ink">
        <NextIntlClientProvider messages={messages}>
          <CursorFollower />
          <ScrollRailIndicator />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <ArchitectContactCard />
          <ChatWidget />
          <FloatingCta />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
