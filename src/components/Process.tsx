import { stages } from "@/lib/site";

/** How a project runs: a line that draws down the page and lights each step as it arrives. */
export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-navy px-5 py-24 text-sheet lg:px-8 lg:py-36">
      <div aria-hidden="true" data-parallax="0.12"
        className="pointer-events-none absolute -right-24 top-10 h-[28rem] w-[28rem] rounded-full bg-glow/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-[80rem] gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p data-reveal="fade" className="text-sm font-bold uppercase tracking-[0.22em] text-sky">How we work</p>
          <h2 data-split className="mt-4 text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold">How we build it, in four steps</h2>
          <p data-reveal className="mt-6 max-w-[26rem] text-lg text-sheet/80">
            You see working screens early and often, and the price never moves once it is in writing.
          </p>
        </div>

        <ol className="relative">
          <span aria-hidden="true" className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-white/12" />
          <span aria-hidden="true" data-line="y" className="absolute bottom-6 left-[1.6rem] top-6 w-px origin-top bg-gradient-to-b from-gold via-sky to-glow" />
          {stages.map((s, i) => (
            <li key={s.name} data-step className="relative grid grid-cols-[3.2rem_1fr] gap-6 pb-14 last:pb-0">
              <span className="step-dot relative z-10 grid h-[3.2rem] w-[3.2rem] place-items-center rounded-full border border-white/15 bg-navy font-display text-lg font-extrabold text-sheet">
                {i + 1}
              </span>
              <div data-reveal="left" className="glass rounded-2xl p-6 lg:p-8">
                <h3 className="text-2xl font-bold lg:text-3xl">{s.name}</h3>
                <p className="mt-2 text-lg text-sheet/80">{s.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
