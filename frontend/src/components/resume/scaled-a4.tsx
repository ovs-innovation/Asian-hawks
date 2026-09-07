"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const A4_W = 794;
const A4_H = 1123;

export function ScaledA4({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.45);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const update = () => {
      const avail = frame.clientWidth;
      if (!avail) return;
      const next = Math.min(1, Math.max(0.3, avail / A4_W));
      setScale((prev) => (Math.abs(prev - next) < 0.01 ? prev : next));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(frame);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={frameRef} className="mx-auto w-full">
      <div
        className="relative mx-auto overflow-hidden rounded-sm bg-white shadow-[0_10px_40px_rgba(15,23,42,0.14)] ring-1 ring-black/5"
        style={{ width: A4_W * scale, height: A4_H * scale }}
      >
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: A4_W, minHeight: A4_H, transform: `scale(${scale})` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
