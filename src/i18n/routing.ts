import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["tr", "en"],
  defaultLocale: "tr",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/hakkimizda": {
      tr: "/hakkimizda",
      en: "/about",
    },
    "/hizmetler": {
      tr: "/hizmetler",
      en: "/services",
    },
    "/surec": {
      tr: "/surec",
      en: "/process",
    },
    "/iletisim": {
      tr: "/iletisim",
      en: "/contact",
    },
    "/projeler": {
      tr: "/projeler",
      en: "/projects",
    },
    "/projeler/[slug]": {
      tr: "/projeler/[slug]",
      en: "/projects/[slug]",
    },
    "/on-kesif": {
      tr: "/on-kesif",
      en: "/pre-assessment",
    },
    "/maliyet-hesaplama": {
      tr: "/maliyet-hesaplama",
      en: "/cost-calculator",
    },
    "/randevu": {
      tr: "/randevu",
      en: "/appointment",
    },
  },
});

export type AppLocale = (typeof routing.locales)[number];
