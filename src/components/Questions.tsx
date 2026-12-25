import { questions, site, helloUrl } from "@/lib/site";

export default function Questions() {
  return (
    <section id="questions" className="on-paper bg-paper px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[80rem] gap-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
        <div>
          <h2 data-split className="text-[clamp(2.2rem,4.6vw,3.6rem)] font-extrabold">Questions people ask before they start</h2>
          <p data-reveal className="mt-5 text-lg">
            Have a different question? Message us on WhatsApp at{" "}
            <a href={helloUrl} target="_blank" rel="noopener" className="whitespace-nowrap font-bold text-navy underline decoration-blue decoration-2 underline-offset-4">{site.whatsappDisplay}</a>.
          </p>
        </div>
        <div className="border-t-2 border-navy">
          {questions.map((item, i) => (
            <details key={item.q} open={i === 0} data-reveal className="group border-b border-navy/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-xl font-bold lg:text-2xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden="true" className="relative h-5 w-5 shrink-0 before:absolute before:left-0 before:top-[9px] before:h-[3px] before:w-5 before:bg-blue after:absolute after:left-[9px] after:top-0 after:h-5 after:w-[3px] after:bg-blue after:transition-transform group-open:after:rotate-90" />
              </summary>
              <p className="max-w-[38rem] pb-6 text-lg">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
