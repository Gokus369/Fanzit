"use client";

import { services } from "@/lib/site";

/** The price list as a grid of cards. A soft light follows the pointer over each one. */
export default function Services() {
  const track = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="services" className="glow-bg overflow-hidden bg-night px-5 py-24 text-sheet lg:px-8 lg:py-36">
      <div className="mx-auto max-w-[80rem]">
        <div className="grid items-end gap-6 lg:grid-cols-[7fr_5fr]">
          <div>
            <p data-reveal="fade" className="text-sm font-bold uppercase tracking-[0.22em] text-sky">Services and prices</p>
            <h2 data-split className="mt-4 text-[clamp(2.4rem,5.6vw,4.6rem)] font-extrabold">What we build, with prices up front</h2>
          </div>
          <p data-reveal className="max-w-[26rem] text-lg text-sheet/80 lg:justify-self-end">
            Every quote is a fixed price in writing, before any work starts.
          </p>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <li
              key={s.name}
              data-reveal="scale"
              onPointerMove={track}
              className={`card glass flex flex-col rounded-3xl p-7 lg:p-8 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-sheet/50">0{i + 1}</span>
                <span className="h-2 w-2 rounded-full bg-glow shadow-[0_0_14px_#5cc8ff]" />
              </div>
              <h3 className="mt-10 text-[1.8rem] font-bold lg:text-[2rem]">{s.name}</h3>
              <p className="mt-3 max-w-[30rem] flex-1 text-sheet/80">{s.text}</p>
              <div className="mt-8 border-t border-white/10 pt-5">
                {s.price ? (
                  <p className="font-display text-2xl font-extrabold text-sky lg:text-[1.75rem]" data-count>{s.price}</p>
                ) : (
                  <a href="#quote" className="group inline-flex items-center gap-2 font-bold text-sky">
                    Ask for a quote <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
