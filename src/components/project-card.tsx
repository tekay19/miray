"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { PlanMotif } from "@/components/plan-motif";

export function ProjectCard({
  href,
  title,
  category,
  image,
}: {
  href: string;
  title: string;
  location?: string;
  year?: string;
  area?: string;
  category: string;
  image?: string;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="perspective-1000 h-full">
      <Link
        ref={cardRef}
        href={href}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          transform: isHovered ? "translateY(-4px)" : "translateY(0px)",
          transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, box-shadow 0.4s ease",
        }}
        className="group relative block border border-black/5 bg-canvas transition-all duration-500 hover:border-brass/50 hover:shadow-2xl overflow-hidden"
      >
        {/* Project Visual Container */}
        <div className="relative h-64 sm:h-72 overflow-hidden bg-plaster">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <PlanMotif className="absolute inset-0 h-full w-full text-walnut/[0.08] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:text-walnut/[0.14]" />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
          
          <div className="absolute top-4 right-4 rounded-full border border-brass/40 bg-canvas/90 px-3 py-1 text-[10px] font-mono tracking-widest text-brass uppercase backdrop-blur-md shadow-sm">
            {category}
          </div>
        </div>

        {/* Content Area */}
        <div className="border-t border-black/5 p-6 bg-canvas group-hover:bg-canvas/95 transition-colors">
          <div className="flex items-center justify-between">
            <h3 className="font-display-normal text-xl text-ink font-light group-hover:text-walnut transition-colors">
              {title}
            </h3>
            <span className="text-lg text-ink transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-brass">
              →
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
