"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SceneArt from "./SceneArt";
import { artTimeline } from "@/lib/scene-timeline";
import { day, stages } from "@/lib/site";

const STILL_AT = [0.39, 0.585, 0.785, 1];

/** One still frame of the scene, used when the visitor prefers reduced motion. */
function Still({ at }: { at: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const art = ref.current?.querySelector(".art");
    if (!art) return;
    // gsap.context records the original inline styles, so a rebuild starts clean
    let ctx = gsap.context(() => { artTimeline(art).progress(at); });
    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        ctx.revert();
        ctx = gsap.context(() => { artTimeline(art).progress(at); });
      }, 150);
    };
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("resize", onResize); window.clearTimeout(timer); ctx.revert(); };
  }, [at]);
  return (
    <div ref={ref} className="relative aspect-square w-full overflow-hidden rounded-xl">
      <SceneArt className="art-still" />
    </div>
  );
}

export default function Scene({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const root = wrap.current;
    if (!root) return;
    if (!html.classList.contains("scene-on")) {
      setStill(html.classList.contains("scene-still"));
      return;
    }
    let mm: gsap.MatchMedia | undefined;
    // Start after the first paint, in its own task, so the page is usable sooner.
    const start = () => { try {
      gsap.registerPlugin(ScrollTrigger);
      gsap.config({ nullTargetWarn: false });
      ScrollTrigger.config({ ignoreMobileResize: true });
      const q = gsap.utils.selector(root);
      const track = q(".track")[0] as HTMLElement;

      mm = gsap.matchMedia();
      mm.add({ desktop: "(min-width: 1024px)", mobile: "(max-width: 1023.98px)" }, (ctx) => {
        const desktop = !!ctx.conditions?.desktop;
        const art = q(".stage .art")[0];
        const tl = artTimeline(art);

        // Hero copy hands over to one short line per part of the day
        tl.to(q(".hero-copy"), { opacity: 0, y: -24, duration: 5, ease: "power1.in" }, 12);
        const caps = q(".cap");
        const cut = [18, 39, 59, 79];
        caps.forEach((cap, i) => {
          tl.fromTo(cap, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 3.5, ease: "power2.out" }, cut[i]);
          if (i < caps.length - 1) tl.to(cap, { opacity: 0, y: -18, duration: 2.5, ease: "power1.in" }, cut[i + 1] - 2.5);
        });
        tl.fromTo(q(".prog"), { opacity: 0 }, { opacity: 1, duration: 2 }, 18);
        tl.fromTo(q(".prog i"), { scaleX: 0 }, { scaleX: 1, duration: 80, ease: "none" }, 20);

        ScrollTrigger.create({
          animation: tl,
          trigger: root,
          start: "top top",
          end: () => "+=" + track.offsetHeight,
          scrub: 0.5,
          invalidateOnRefresh: true,
        });

        // The night frame stays put and becomes the background of the services list
        const out = gsap.timeline({
          scrollTrigger: { trigger: q(".services")[0], start: "top 92%", end: "top 40%", scrub: 0.5 },
        });
        out.to(q(".caps"), { opacity: 0, ease: "none" }, 0);
        if (!desktop) out.to(q(".stage .board")[0], { opacity: 0.08, ease: "none" }, 0);
      });
      (window as unknown as { __sceneReady?: boolean }).__sceneReady = true;
    } catch {
      html.classList.remove("scene-on"); // fall back to the plain, readable page
    } };
    const id = window.setTimeout(start, 60);
    return () => { window.clearTimeout(id); mm?.revert(); };
  }, []);

  const pad = "px-5 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-4";

  return (
    <section ref={wrap} id="top" className="relative bg-navy text-sheet">
      <div className="stage relative flex h-svh min-h-[35rem] flex-col overflow-hidden pt-14 text-navy lg:flex-row">
        <SceneArt />
        <div className={`relative z-10 flex items-center pb-2 pt-7 lg:w-[44%] lg:shrink-0 lg:pb-0 lg:pt-0 ${pad}`}>
          <div className="hero-copy">
            <h1 className="text-[clamp(2.15rem,8.6vw,3rem)] font-extrabold lg:text-[clamp(3rem,4.6vw,4.6rem)]">
              Software built around how your business runs
            </h1>
            <p className="mt-4 max-w-[34rem] text-[1.05rem] lg:mt-6 lg:text-xl">
              Fanzcit builds websites, mobile apps and business software for Indian businesses.
              Websites from ₹3,000. Apps and software from ₹15,000.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-8">
              <a href="#quote" className="rounded-full bg-navy px-6 py-3.5 text-lg font-bold text-sheet hover:bg-deep">
                Get a free quote
              </a>
              <a href="#services" className="py-2 font-bold underline decoration-navy decoration-2 underline-offset-4">
                See prices
              </a>
            </div>
            <ul className="mt-7 hidden gap-x-6 gap-y-1 text-[0.95rem] lg:flex lg:flex-wrap">
              <li>Fixed price in writing</li>
              <li>You own the code</li>
              <li>Support after launch</li>
            </ul>
          </div>
          <div className={`caps pointer-events-none absolute inset-0 pt-7 lg:pt-0 ${pad}`} aria-hidden="true">
            {day.map((d, i) => (
              <div className={`cap ${i === 3 ? "text-sheet" : ""}`} key={d.name}>
                <p className="font-display text-lg font-bold lg:text-2xl">{d.time}</p>
                <p className="mt-1 font-display text-[clamp(2.6rem,11vw,3.6rem)] font-extrabold leading-none tracking-tight lg:text-[clamp(4rem,6.4vw,6.4rem)]">{d.name}</p>
                <p className="mt-3 max-w-[24rem] text-lg lg:mt-5 lg:text-2xl lg:leading-snug">{d.line}</p>
              </div>
            ))}
            <div className="prog absolute bottom-3 left-5 h-1 w-40 overflow-hidden rounded-full bg-navy/20 opacity-0 lg:bottom-[14%] lg:left-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:w-56"><i /></div>
          </div>
        </div>
      </div>

      <div className="track" aria-hidden="true" />

      {/* Always in the page: read by screen readers, and shown as the plain version
          when motion is reduced or the animation cannot run. */}
      <div className="steps-static relative z-10 bg-navy px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-[80rem]">
          <h2 className="text-4xl font-extrabold lg:text-5xl">A day in your shop, with the system running</h2>
          <ol className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {day.map((d, i) => (
              <li key={d.name}>
                {still && <Still at={STILL_AT[i]} />}
                <h3 className="mt-4 text-2xl font-bold">{d.name}, {d.time}</h3>
                <p className="mt-2 text-sheet/90">{d.line}</p>
              </li>
            ))}
          </ol>
          <h2 className="mt-16 text-3xl font-extrabold lg:text-4xl">How we build it, in four steps</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((s, i) => (
              <li key={s.name}>
                <h3 className="text-xl font-bold">{i + 1}. {s.name}</h3>
                <p className="mt-2 text-sheet/90">{s.line}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-sheet/80">The names and amounts in the pictures are sample data.</p>
        </div>
      </div>

      {children}
    </section>
  );
}
