"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function ProjectImageGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  return (
    <>
      <div className="mt-16 grid gap-4 sm:grid-cols-3">
        {images.map((img, i) => (
          <button
            key={img}
            type="button"
            onClick={() => setOpenIndex(i)}
            aria-label={`${title} — görsel ${i + 1}, büyütmek için tıklayın`}
            className="group relative h-56 cursor-zoom-in overflow-hidden border border-hairline bg-plaster"
          >
            <Image
              src={img}
              alt={`${title} — ${i + 1}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          images={images}
          index={openIndex}
          title={title}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
        />
      )}
    </>
  );
}

function Lightbox({
  images,
  index,
  title,
  onClose,
  onIndexChange,
}: {
  images: string[];
  index: number;
  title: string;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}) {
  const total = images.length;
  const src = images[index];

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const drag = useRef({ dragging: false, startX: 0, startY: 0, startPan: { x: 0, y: 0 } });
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [index]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (total > 1 && e.key === "ArrowRight") onIndexChange((index + 1) % total);
      if (total > 1 && e.key === "ArrowLeft") onIndexChange((index - 1 + total) % total);
    }
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [index, total, onClose, onIndexChange]);

  function onPointerDown(e: React.PointerEvent) {
    if (zoom === 1) return;
    drag.current = { dragging: true, startX: e.clientX, startY: e.clientY, startPan: pan };
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (drag.current.dragging) {
      const dx = e.clientX - drag.current.startX;
      const dy = e.clientY - drag.current.startY;
      setPan({ x: drag.current.startPan.x + dx, y: drag.current.startPan.y + dy });
      return;
    }
    if (zoom === 1 && frameRef.current) {
      const rect = frameRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ rx: ny * -8, ry: nx * 8 });
    }
  }

  function endDrag() {
    drag.current.dragging = false;
  }

  function toggleZoom() {
    setZoom((z) => (z === 1 ? 2.2 : 1));
    setPan({ x: 0, y: 0 });
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Kapat"
        onClick={onClose}
        className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center border border-plaster/30 text-plaster transition-colors hover:border-brass hover:text-brass"
      >
        ✕
      </button>

      {total > 1 && (
        <>
          <button
            type="button"
            aria-label="Önceki görsel"
            onClick={(e) => {
              e.stopPropagation();
              onIndexChange((index - 1 + total) % total);
            }}
            className="absolute top-1/2 left-4 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-plaster/30 text-plaster transition-colors hover:border-brass hover:text-brass"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Sonraki görsel"
            onClick={(e) => {
              e.stopPropagation();
              onIndexChange((index + 1) % total);
            }}
            className="absolute top-1/2 right-4 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-plaster/30 text-plaster transition-colors hover:border-brass hover:text-brass"
          >
            →
          </button>
        </>
      )}

      <div
        ref={frameRef}
        className="relative h-[78vh] w-[92vw] max-w-5xl touch-none select-none"
        style={{ perspective: 1200 }}
        onClick={(e) => e.stopPropagation()}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={() => {
          endDrag();
          setTilt({ rx: 0, ry: 0 });
        }}
        onDoubleClick={toggleZoom}
      >
        <div
          className={`relative h-full w-full overflow-hidden border border-brass/20 shadow-2xl transition-transform duration-200 ease-out ${
            zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
          }`}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <div
            className="relative h-full w-full transition-transform duration-150 ease-out"
            style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
          >
            <Image
              src={src}
              alt={`${title} — ${index + 1}`}
              fill
              className="object-contain"
              sizes="92vw"
              priority
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-widest text-plaster/60 uppercase">
        {index + 1} / {total} · Yakınlaştırmak için çift tıklayın · sürükleyerek gezinin
      </div>
    </div>
  );
}
