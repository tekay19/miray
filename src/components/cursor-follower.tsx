"use client";

import { useEffect, useRef } from "react";

export function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hide custom cursor on touch/mobile devices or reduced motion preference
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHovered = false;
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Detect hover state on interactive elements
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.closest("a") ||
          target.closest("button") ||
          target.getAttribute("role") === "button" ||
          target.classList.contains("interactive-hover-target"))
      ) {
        isHovered = true;
      } else {
        isHovered = false;
      }
    };

    const render = () => {
      // Direct DOM update for dot (instant tracking)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(${
          isHovered ? 0 : 1
        })`;
      }

      // Smooth Lerp for ring (silk-smooth trailing aura)
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${
          isHovered ? 1.6 : 1
        })`;

        if (isHovered) {
          ringRef.current.style.borderColor = "var(--color-brass)";
          ringRef.current.style.backgroundColor = "rgba(200, 159, 86, 0.15)";
        } else {
          ringRef.current.style.borderColor = "rgba(200, 159, 86, 0.35)";
          ringRef.current.style.backgroundColor = "transparent";
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Reticle Dot - Instant 0-lag tracking */}
      <div
        ref={dotRef}
        className="pointer-events-none absolute -top-1 -left-1 h-2 w-2 rounded-full bg-brass shadow-sm transition-transform duration-75 ease-out"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />

      {/* Reticle Outer Ring - Hardware Accelerated Smooth Trailing Lerp */}
      <div
        ref={ringRef}
        className="pointer-events-none absolute -top-4 -left-4 h-8 w-8 rounded-full border border-brass/40 transition-colors duration-200 ease-out"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />
    </div>
  );
}
