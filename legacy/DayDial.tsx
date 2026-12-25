"use client";

import { useEffect, useRef } from "react";

/**
 * A small sun that turns into a moon as the page is scrolled from top to bottom,
 * so the "day" keeps going after the shop scene. Desktop only, decorative.
 */
export default function DayDial() {
  const disc = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (disc.current) disc.current.style.transform = `rotate(${p * 180}deg)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed bottom-6 right-6 z-40 hidden h-14 w-14 overflow-hidden rounded-full border-2 border-gold bg-navy lg:block">
      <div ref={disc} className="absolute left-0 top-0 h-28 w-14 origin-center">
        <span className="absolute left-1/2 top-3.5 h-7 w-7 -translate-x-1/2 rounded-full bg-gold" />
        <span className="absolute bottom-3.5 left-1/2 h-7 w-7 -translate-x-1/2 rotate-180 rounded-full bg-sheet shadow-[inset_-7px_-3px_0_#d9caa0]" />
      </div>
    </div>
  );
}
