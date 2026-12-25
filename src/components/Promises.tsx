import { promises } from "@/lib/site";

/** The four promises, written out like the terms on a signed bill. */
export default function Promises() {
  return (
    <section id="promises" className="overflow-hidden bg-gold px-5 py-24 text-navy lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[80rem] items-center gap-12 lg:grid-cols-[5fr_6fr]">
        <div>
          <h2 data-split className="text-[clamp(2.4rem,5.6vw,4.4rem)] font-extrabold">What you get with every project</h2>
          <p data-reveal className="mt-5 max-w-[26rem] text-xl">Four promises. They go into your quote, in writing.</p>
        </div>
        <div data-reveal="right" className="on-paper relative -rotate-1 rounded-sm bg-sheet px-6 py-8 text-navy shadow-[0_24px_50px_rgba(8,18,29,.3)] sm:px-10 sm:py-10">
          <p className="stamp absolute -top-4 right-5 bg-sheet text-lg sm:right-8">In writing</p>
          <ul>
            {promises.map((p) => (
              <li key={p.name} className="grid grid-cols-[2.2rem_1fr] gap-x-2 border-b border-pen/25 py-5 first:pt-2 last:border-0 last:pb-2">
                <svg viewBox="0 0 32 32" className="draw mt-1 h-7 w-7 text-blue" aria-hidden="true">
                  <path d="M5 17c3 2 5 5 7 9 4-9 9-15 16-20" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <h3 className="text-2xl font-bold sm:text-[1.7rem]">{p.name}</h3>
                  <p className="mt-1.5">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
