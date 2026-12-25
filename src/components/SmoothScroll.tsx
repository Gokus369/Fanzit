"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Lenis smooth scrolling, kept in step with GSAP. Skipped for reduced motion. */
export default function SmoothScroll() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    gsap.registerPlugin(ScrollTrigger);
    let lenis: Lenis | undefined;
    const tick = (t: number) => lenis?.raf(t * 1000);
    const id = window.setTimeout(() => {
      lenis = new Lenis({ anchors: true, lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }, 120);
    return () => {
      window.clearTimeout(id);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);
  return null;
}
