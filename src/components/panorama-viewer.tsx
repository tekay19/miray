"use client";

import { useCallback, useRef, useState } from "react";

const STRIP_WIDTH = 2400;
const STRIP_HEIGHT = 420;

function PanoramaStrip() {
  const roofs = [180, 620, 1080, 1540, 2000];
  return (
    <svg
      width={STRIP_WIDTH}
      height={STRIP_HEIGHT}
      viewBox={`0 0 ${STRIP_WIDTH} ${STRIP_HEIGHT}`}
      className="block h-full"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M0 340 H2400" />
        {roofs.map((x) => (
          <g key={x}>
            <path d={`M${x - 140} 340 L${x} 200 L${x + 140} 340`} />
            <rect x={x - 90} y={260} width="60" height="80" />
            <rect x={x + 30} y={280} width="50" height="60" />
          </g>
        ))}
        <path d="M0 340 C 300 320, 500 300, 800 335 S 1400 350, 1700 330 S 2100 310, 2400 340" />
      </g>
    </svg>
  );
}

export function PanoramaViewer({
  heading,
  hint,
  note,
}: {
  heading: string;
  hint: string;
  note: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ startX: 0, startOffset: 0, dragging: false });
  const [offset, setOffset] = useState(0);

  const clamp = useCallback((value: number, containerWidth: number) => {
    const max = Math.max(0, STRIP_WIDTH - containerWidth);
    return Math.min(max, Math.max(0, value));
  }, []);

  function onPointerDown(e: React.PointerEvent) {
    drag.current = { startX: e.clientX, startOffset: offset, dragging: true };
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!drag.current.dragging || !containerRef.current) return;
    const dx = e.clientX - drag.current.startX;
    setOffset(
      clamp(
        drag.current.startOffset - dx,
        containerRef.current.clientWidth,
      ),
    );
  }

  function endDrag() {
    drag.current.dragging = false;
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
          {heading}
        </span>
        <span className="font-mono text-[10px] tracking-[0.15em] text-mist uppercase">
          {hint}
        </span>
      </div>
      <div
        ref={containerRef}
        className="relative h-[280px] touch-none overflow-hidden border border-hairline bg-canvas select-none sm:h-[360px]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        role="img"
        aria-label={heading}
      >
        <div
          className="h-full cursor-grab text-walnut/50 active:cursor-grabbing"
          style={{
            width: STRIP_WIDTH,
            transform: `translateX(-${offset}px)`,
          }}
        >
          <PanoramaStrip />
        </div>
      </div>
      <p className="font-body mt-2 text-xs text-mist italic">{note}</p>
    </div>
  );
}
