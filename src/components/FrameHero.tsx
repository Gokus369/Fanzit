"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { story } from "@/lib/site";

const COUNT = 160;
type Set = "desktop" | "tablet" | "mobile";
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const src = (set: Set, i: number) => `${BASE}/frames/${set}/${String(i + 1).padStart(4, "0")}.webp`;

/** Which frame set fits this screen: landscape gets the wide film, portrait the tall ones. */
function pickSet(): Set {
  const w = window.innerWidth, h = window.innerHeight;
  if (w / h >= 1) return "desktop";
  return w >= 700 ? "tablet" : "mobile";
}

/** Load order: a coarse pass over the whole film first, then fill in the gaps. */
function loadOrder() {
  const seen = new Set<number>();
  const out: number[] = [];
  for (const step of [32, 16, 8, 4, 2, 1]) {
    for (let i = 0; i < COUNT; i += step) if (!seen.has(i)) { seen.add(i); out.push(i); }
  }
  if (!seen.has(COUNT - 1)) out.splice(1, 0, COUNT - 1);
  return out;
}

export default function FrameHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || !html.classList.contains("motion")) return;

    const canvas = el.querySelector("canvas") as HTMLCanvasElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) { html.classList.remove("motion"); return; }

    let set: Set = pickSet();
    let images: (HTMLImageElement | null)[] = [];
    let generation = 0;
    let current = 0;
    let drawn = -1;

    const nearest = (i: number) => {
      if (images[i]) return images[i];
      for (let d = 1; d < COUNT; d++) {
        if (images[i - d]) return images[i - d];
        if (images[i + d]) return images[i + d];
      }
      return null;
    };

    const draw = (force = false) => {
      const i = Math.round(current);
      const img = nearest(i);
      if (!img || (!force && drawn === i && images[i])) return;
      drawn = images[i] ? i : -1;
      const cw = canvas.width, ch = canvas.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s, h = img.naturalHeight * s;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      ctx.imageSmoothingQuality = "high";
      draw(true);
    };

    const load = () => {
      const gen = ++generation;
      images = new Array(COUNT).fill(null);
      const queue = loadOrder();
      let active = 0;
      const next = () => {
        if (gen !== generation) return;
        while (active < 6 && queue.length) {
          const i = queue.shift()!;
          const img = new Image();
          img.decoding = "async";
          img.src = src(set, i);
          active++;
          img.decode().catch(() => {}).finally(() => {
            active--;
            if (gen !== generation) return;
            if (img.naturalWidth) {
              images[i] = img;
              if (i === 0) el.classList.add("ready");
              if (Math.abs(i - current) < 20 || drawn !== Math.round(current)) draw(true);
            }
            next();
          });
        }
      };
      next();
    };

    load();
    size();

    gsap.registerPlugin(ScrollTrigger);
    const q = gsap.utils.selector(el);
    const gctx = gsap.context(() => {});
    gctx.add(() => {
    const film = { f: 0 };
    const tl = gsap.timeline({ defaults: { ease: "none" } });
    tl.to(film, { f: COUNT - 1, duration: 100, onUpdate: () => { current = film.f; draw(); } }, 0);

    // Headline lifts away, then one caption per beat of the film
    tl.to(q(".hero-copy"), { opacity: 0, y: -60, filter: "blur(6px)", duration: 8, ease: "power2.in" }, 5);
    tl.to(q(".scroll-hint"), { opacity: 0, duration: 4 }, 2);
    
    q(".cap").forEach((cap, i) => {
      const at = story[i].at * 100;
      tl.fromTo(cap, { opacity: 0, y: 50, filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 5, ease: "power3.out" }, at - 6);
      tl.fromTo(cap.querySelectorAll(".cap-line"), { scaleX: 0 }, { scaleX: 1, duration: 5, ease: "power2.out" }, at - 4);
      if (i < story.length - 1) tl.to(cap, { opacity: 0, y: -40, filter: "blur(6px)", duration: 4, ease: "power2.in" }, story[i + 1].at * 100 - 9);
    });
    q(".dot").forEach((d, i) => {
      tl.to(d, { scale: 1.6, backgroundColor: "#f5a300", duration: 2 }, story[i].at * 100 - 6);
    });
    tl.fromTo(q(".rail-fill"), { scaleY: 0 }, { scaleY: 1, duration: 100 }, 0);
    tl.fromTo(q(".rail"), { opacity: 0 }, { opacity: 1, duration: 4 }, 8);

    ScrollTrigger.create({
      trigger: q(".hero-track")[0],
      start: "top top",
      end: "bottom bottom",
      animation: tl,
      scrub: 0.8,
    });

    // Intro: the headline rises in on load
    gsap.fromTo(q(".hero-in"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, ease: "power3.out", delay: 0.15 });
    });

    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const next = pickSet();
        if (next !== set) { set = next; drawn = -1; load(); }
        size();
      }, 150);
    };
    window.addEventListener("resize", onResize);
    (window as unknown as { __sceneReady?: boolean }).__sceneReady = true;

    return () => {
      generation++;
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
      gctx.revert();
    };
  }, []);

  return (
    <section ref={root} id="top" className="hero relative bg-night text-sheet">
      <div className="hero-track">
        <div className="hero-stage overflow-hidden">
          {/* First frame as a picture, so something shows before the film loads and without JavaScript */}
          <picture>
            <source media="(orientation: portrait) and (max-width: 699px)" srcSet={src("mobile", COUNT - 1)} />
            <source media="(orientation: portrait)" srcSet={src("tablet", COUNT - 1)} />
            <img src={src("desktop", COUNT - 1)} alt="" className="hero-poster absolute inset-0 h-full w-full object-cover" />
          </picture>
          <canvas className="absolute inset-0 h-full w-full" aria-hidden="true" />

          {/* Shading for legible text over the film */}
          <div className="hero-shade pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />

          <div className="relative z-10 mx-auto flex h-full max-w-[80rem] items-end px-5 pb-24 pt-14 lg:items-center lg:px-8 lg:pb-0">
            <div className="hero-copy max-w-[40rem]">
              <p className="hero-in inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-semibold text-sky backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
                Software for Indian businesses
              </p>
              <h1 className="hero-in mt-5 text-[clamp(2.6rem,9vw,3.4rem)] font-extrabold lg:text-[clamp(3.4rem,5.4vw,5.6rem)]">
                Software built around how your business <span className="text-glow">runs</span>
              </h1>
              <p className="hero-in mt-5 max-w-[34rem] text-[1.1rem] text-sheet/85 lg:mt-7 lg:text-xl">
                Websites, mobile apps and business software. Websites from ₹3,000. Apps and software from ₹15,000.
              </p>
              <div className="hero-in mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-9">
                <a href="#quote" className="btn-gold">Get a free quote</a>
                <a href="#services" className="group inline-flex items-center gap-2 py-2 font-bold">
                  See prices
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>

            <div className="caps pointer-events-none absolute inset-x-5 bottom-[16%] lg:inset-x-8 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2" aria-hidden="true">
              {story.map((s, i) => (
                <div className="cap" key={s.name}>
                  <p className="flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-sky lg:text-base">
                    <span>0{i + 1}</span>
                    <span className="cap-line h-px w-10 origin-left bg-sky/70" />
                    <span>{s.tag}</span>
                  </p>
                  <p className="mt-3 max-w-[38rem] font-display text-[clamp(2.2rem,9vw,3rem)] font-extrabold leading-[1.02] tracking-tight lg:text-[clamp(3rem,5vw,5rem)]">{s.name}</p>
                  <p className="mt-3 max-w-[28rem] text-lg text-sheet/85 lg:mt-5 lg:text-xl">{s.line}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Progress rail with a dot per beat */}
          <div className="rail pointer-events-none absolute right-5 top-1/2 z-10 hidden h-48 w-px -translate-y-1/2 bg-white/15 opacity-0 md:block lg:right-10" aria-hidden="true">
            <i className="rail-fill absolute inset-0 origin-top bg-gold" />
            {story.map((s) => (
              <span key={s.name} className="dot absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-white/50" style={{ top: `${s.at * 100}%` }} />
            ))}
          </div>

          <div className="scroll-hint pointer-events-none absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-sheet/70 lg:flex" aria-hidden="true">
            Scroll
            <span className="relative h-10 w-6 rounded-full border-2 border-sheet/40"><i className="scroll-wheel absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-gold" /></span>
          </div>
        </div>
      </div>

      {/* Always in the page for screen readers; shown as the plain version when motion is off */}
      <div className="story-static relative z-10 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-[80rem]">
          <h2 className="text-4xl font-extrabold lg:text-5xl">From one screen to the whole business</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {story.map((s, i) => (
              <li key={s.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src("desktop", s.frame - 1)} alt="" loading="lazy" className="still-img aspect-video w-full rounded-xl object-cover" />
                <p className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-sky">0{i + 1} · {s.tag}</p>
                <h3 className="mt-1 text-2xl font-bold">{s.name}</h3>
                <p className="mt-2 text-sheet/85">{s.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
