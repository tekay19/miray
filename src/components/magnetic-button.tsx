"use client";

import { useRef, useState } from "react";
import { Link } from "@/i18n/navigation";

type MagneticButtonProps = {
  href: React.ComponentProps<typeof Link>["href"];
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  showArrow?: boolean;
};

export function MagneticButton({
  href,
  children,
  variant = "primary",
  className = "",
  showArrow = true,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Magnet strength (pull distance)
    const distanceX = (e.clientX - centerX) * 0.25;
    const distanceY = (e.clientY - centerY) * 0.25;

    setPosition({ x: distanceX, y: distanceY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles =
    "group relative inline-flex items-center justify-center gap-3 px-7 py-3.5 text-xs tracking-[0.1em] uppercase font-mono transition-all duration-300 ease-out select-none overflow-hidden";

  const variantStyles = {
    primary:
      "bg-brass text-ink hover:bg-plaster hover:text-ink shadow-lg shadow-brass/10 hover:shadow-brass/25 border border-brass",
    secondary:
      "bg-walnut text-plaster hover:bg-ink hover:text-plaster shadow-md border border-walnut-dark",
    outline:
      "border border-plaster/50 text-plaster hover:border-plaster hover:bg-plaster/10 backdrop-blur-xs",
  };

  return (
    <Link
      ref={buttonRef}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {/* Shimmer line on hover */}
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ease-in-out group-hover:translate-x-full" />

      <span className="relative z-10 font-semibold tracking-widest">{children}</span>

      {showArrow && (
        <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-0.5">
          ↗
        </span>
      )}
    </Link>
  );
}
