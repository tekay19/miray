"use client";

import { useEffect, useRef, useState } from "react";

function AnimatedNumber({
  target,
  prefix = "",
  suffix = "",
  formatter,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  formatter?: (val: number) => string;
}) {
  const [current, setCurrent] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2200; // 2.2 seconds smooth ease-out
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            // Ease-out cubic formula for smooth deceleration
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(easeOutProgress * target);

            setCurrent(value);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCurrent(target);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [target, hasAnimated]);

  const formattedValue = formatter ? formatter(current) : current.toLocaleString("tr-TR");

  return (
    <span ref={ref} className="font-display-wide text-3xl sm:text-4xl lg:text-5xl text-ink font-light tracking-tight">
      {prefix}{formattedValue}{suffix}
    </span>
  );
}

export function StatCounterBar() {
  const stats = [
    {
      target: 15,
      suffix: "+",
      label: "Yıllık Mimari Deneyim",
    },
    {
      target: 250,
      suffix: "+",
      label: "Tamamlanan Proje",
    },
    {
      target: 180000,
      suffix: "+",
      formatter: (val: number) => val.toLocaleString("tr-TR"),
      label: "m² Tasarım & Uygulama",
    },
    {
      target: 100,
      prefix: "%",
      label: "Zamanında Teslim",
    },
  ];

  return (
    <section className="relative border-y border-black/5 bg-canvas text-ink py-12 shadow-xs z-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:divide-x md:divide-black/5">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center text-center ${
                index > 0 ? "md:pl-6" : ""
              }`}
            >
              <AnimatedNumber
                target={stat.target}
                prefix={stat.prefix}
                suffix={stat.suffix}
                formatter={stat.formatter}
              />
              <span className="font-mono mt-2 text-[11px] tracking-widest text-mist uppercase font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
