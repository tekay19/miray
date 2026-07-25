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
  },
});

export type AppLocale = (typeof routing.locales)[number];
