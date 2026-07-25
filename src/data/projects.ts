export type ProjectMeta = {
  slug: string;
  has360: boolean;
  hasDrone: boolean;
  isSample: boolean;
};

export const projects: ProjectMeta[] = [
  {
    slug: "atso-renovasyon",
    has360: true,
    hasDrone: false,
    isSample: false,
  },
  {
    slug: "oktay-kunt-ofis",
    has360: true,
    hasDrone: false,
    isSample: false,
  },
  {
    slug: "ornek-daire-1plus1",
    has360: true,
    hasDrone: false,
    isSample: false,
  },
  {
    slug: "apartman-giris-tasarimi",
    has360: true,
    hasDrone: false,
    isSample: false,
  },
  {
    slug: "egeay-makina-kis-bahcesi",
    has360: true,
    hasDrone: false,
    isSample: false,
  },
  {
    slug: "japon-pazari-makam-odasi",
    has360: true,
    hasDrone: false,
    isSample: false,
  },
  {
    slug: "makam-odasi-tasarimi",
    has360: true,
    hasDrone: false,
    isSample: false,
  },
  {
    slug: "soylu-ailesi-villa",
    has360: true,
    hasDrone: true,
    isSample: false,
  },
];

export function getProjectMeta(slug: string): ProjectMeta | undefined {
  return projects.find((p) => p.slug === slug);
}
