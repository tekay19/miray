/**
 * Presentation-only metadata per service. Copy (title, tag, cardText, scope,
 * audience) lives in messages/*.json "services.items", keyed by the same
 * order/slug. `tier` controls display weight on the services listing page
 * and which services surface on the homepage.
 */
export type ServiceMeta = {
  slug: string;
  tier: "primary" | "specialty";
};

export const services: ServiceMeta[] = [
  { slug: "mimari-projelendirme", tier: "primary" },
  { slug: "ic-mimarlik", tier: "primary" },
  { slug: "anahtar-teslim", tier: "primary" },
  { slug: "tadilat-yenileme", tier: "primary" },
  { slug: "konsept-tasarim", tier: "specialty" },
  { slug: "ticari-mekan", tier: "specialty" },
  { slug: "ozel-mobilya", tier: "specialty" },
  { slug: "3d-gorsellestirme", tier: "specialty" },
  { slug: "danismanlik", tier: "specialty" },
];

export function getServiceMeta(slug: string): ServiceMeta | undefined {
  return services.find((s) => s.slug === slug);
}
