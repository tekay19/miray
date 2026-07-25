"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";

export type FilterableProject = {
  slug: string;
  title: string;
  location: string;
  year: string;
  area: string;
  category: string;
  href: string;
  image?: string;
};

export function ProjectFilterGrid({ items }: { items: FilterableProject[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "TÜM PROJELER" },
    { id: "commercial", label: "TİCARİ & OFİS" },
    { id: "villa", label: "VİLLA & KONUT" },
    { id: "interior", label: "İÇ MİMARLIK" },
  ];

  const filteredItems = items.filter((item) => {
    if (selectedCategory === "all") return true;
    const catLower = item.category.toLowerCase();
    if (selectedCategory === "villa") {
      return catLower.includes("villa") || catLower.includes("konut") || catLower.includes("residence");
    }
    if (selectedCategory === "interior") {
      return catLower.includes("iç mimarlık") || catLower.includes("interior") || catLower.includes("dekorasyon");
    }
    if (selectedCategory === "commercial") {
      return catLower.includes("ticari") || catLower.includes("ofis") || catLower.includes("otel") || catLower.includes("restoran");
    }
    return true;
  });

  return (
    <div>
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
        {categories.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 font-mono text-xs tracking-widest uppercase transition-all duration-300 rounded-none border select-none ${
                active
                  ? "border-brass bg-brass text-ink font-semibold shadow-lg shadow-brass/20 scale-105"
                  : "border-black/5 bg-canvas text-ink hover:border-brass/60 hover:text-walnut"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Filtered Project Cards Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-500">
        {filteredItems.map((item) => (
          <ProjectCard
            key={item.slug}
            href={item.href}
            title={item.title}
            location={item.location}
            year={item.year}
            area={item.area}
            category={item.category}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
}
