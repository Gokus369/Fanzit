"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll animations for the whole page, driven by data attributes so the
 * sections stay plain markup:
 *   data-reveal="up|left|right|scale|fade"   fade in as it enters (siblings stagger)
 *   data-split                                headline rises in word by word
 *   data-parallax="0.15"                      drifts against the scroll
 *   data-count                                number counts up (keeps prefix/suffix)
 *   .draw                                     SVG strokes draw themselves
 *   data-line                                 a line that grows with the scroll
 * Nothing runs for reduced motion, so the page is complete without it.
 */
export default function ScrollFX() {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("motion")) return;
    gsap.registerPlugin(ScrollTrigger);
    const undo: (() => void)[] = [];

    const ctx = gsap.context(() => {
      // Reading progress along the top edge
      gsap.fromTo(".read-bar", { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
      });

      // Header turns to frosted glass once the page moves, and steps aside while reading down
      const header = document.querySelector<HTMLElement>(".site-header");
      if (header) {
        ScrollTrigger.create({
          start: 0, end: "max",
          onUpdate: (self) => {
            const y = self.scroll();
            header.classList.toggle("scrolled", y > 30);
            header.classList.toggle("tucked", self.direction === 1 && y > window.innerHeight * 0.8);
          },
        });
      }

      // Word-by-word headlines
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((h) => {
        const original = h.innerHTML;
        const text = h.textContent ?? "";
        h.setAttribute("aria-label", text);
        h.innerHTML = text.split(/\s+/).filter(Boolean)
          .map((w) => w.replace(/&/g, "&amp;").replace(/</g, "&lt;"))
          .map((w) => `<span class="sw" aria-hidden="true"><span class="swi">${w}</span></span>`).join(" ");
        undo.push(() => { h.innerHTML = original; h.removeAttribute("aria-label"); });
        gsap.from(h.querySelectorAll(".swi"), {
          yPercent: 115, rotate: 4, duration: 1, ease: "power4.out", stagger: 0.06,
          scrollTrigger: { trigger: h, start: "top 88%", once: true },
        });
      });

      // Fade-ins, batched so items that enter together stagger
      const from: Record<string, gsap.TweenVars> = {
        up: { y: 56 }, left: { x: -70 }, right: { x: 70 }, scale: { scale: 0.9, y: 30 }, fade: {},
      };
      const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      els.forEach((el) => gsap.set(el, { opacity: 0, ...from[el.dataset.reveal || "up"] }));
      ScrollTrigger.batch(els, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => gsap.to(batch, {
          opacity: 1, x: 0, y: 0, scale: 1, duration: 1.05, ease: "power3.out", stagger: 0.1, overwrite: true,
        }),
      });

      // Parallax drift
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.15");
        gsap.fromTo(el, { y: () => window.innerHeight * speed }, {
          y: () => -window.innerHeight * speed, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
        });
      });

      // Count-ups: "from ₹15,000" counts from 0 and keeps its words
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const text = el.textContent ?? "";
        const m = text.match(/[\d,]+/);
        if (!m) return;
        const target = parseInt(m[0].replace(/,/g, ""), 10);
        const [pre, post] = [text.slice(0, m.index), text.slice((m.index ?? 0) + m[0].length)];
        const n = { v: 0 };
        el.textContent = pre + "0" + post;
        undo.push(() => { el.textContent = text; });
        gsap.to(n, {
          v: target, duration: 1.6, ease: "power2.out",
          onUpdate: () => { el.textContent = pre + Math.round(n.v).toLocaleString("en-IN") + post; },
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      // Ticks and lines that draw themselves
      gsap.utils.toArray<SVGGeometryElement>(".draw path").forEach((p) => {
        const len = p.getTotalLength();
        gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, {
          strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", delay: 0.25,
          scrollTrigger: { trigger: p, start: "top 88%", once: true },
        });
      });

      // Lines that grow with the scroll (the process timeline)
      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) => {
        const vertical = el.dataset.line === "y";
        gsap.fromTo(el, vertical ? { scaleY: 0 } : { scaleX: 0 }, {
          ...(vertical ? { scaleY: 1 } : { scaleX: 1 }), ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top 75%", end: "bottom 55%", scrub: 0.6 },
        });
      });

      // Process steps light up as the line reaches them
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
        ScrollTrigger.create({
          trigger: el, start: "top 65%",
          onEnter: () => el.classList.add("lit"),
          onLeaveBack: () => el.classList.remove("lit"),
        });
      });
    });

    // Fonts and images change heights; measure again once everything is in
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
      undo.forEach((f) => f());
    };
  }, []);
  return null;
}
