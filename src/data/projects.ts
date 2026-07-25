/**
 * Presentation flags per project. Copy (title, summary, body) lives in the
 * messages/*.json "projects.items" array, keyed by the same order/slug.
 * `isSample` marks placeholder content shown before real project photography
 * exists — keep it true until this project is replaced with a real one.
 */
export type ProjectMeta = {
  slug: string;
  has360: boolean;
  hasDrone: boolean;
  isSample: boolean;
};

export const projects: ProjectMeta[] = [
  {
    slug: "ornek-villa-projesi",
    has360: true,
    hasDrone: true,
    isSample: true,
  },
];

export function getProjectMeta(slug: string): ProjectMeta | undefined {
  return projects.find((p) => p.slug === slug);
}
