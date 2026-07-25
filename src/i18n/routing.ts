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
    "/hizmetler/[slug]": {
      tr: "/hizmetler/[slug]",
      en: "/services/[slug]",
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
    "/blog": {
      tr: "/blog",
      en: "/blog",
    },
    "/blog/[slug]": {
      tr: "/blog/[slug]",
      en: "/blog/[slug]",
    },
  },
});

export type AppLocale = (typeof routing.locales)[number];
