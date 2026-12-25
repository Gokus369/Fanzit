"use client";

import { useState } from "react";
import { needs, quoteMessage, site, whatsappUrl, type Quote } from "@/lib/site";

export default function QuoteForm() {
  const [q, setQ] = useState<Quote>({ name: "", phone: "", need: needs[0], about: "" });
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const message = quoteMessage(q);
  const set = (k: keyof Quote) => (e: { target: { value: string } }) => {
    setQ({ ...q, [k]: e.target.value });
    setError("");
    setStatus("");
  };

  /** Returns true when the form can be sent. Otherwise shows what is missing. */
  const check = () => {
    if (q.name.trim()) return true;
    setError("Add your name so we know who is asking.");
    setStatus("");
    document.getElementById("q-name")?.focus();
    return false;
  };

  const copy = async () => {
    if (!check()) return;
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Message copied. Paste it into WhatsApp or an email.");
    } catch {
      setStatus("Copying is blocked in this browser. Select the message on the right and copy it.");
    }
  };

  const field = "mt-1 w-full rounded-none border-0 border-b-2 border-navy/40 bg-transparent px-0 py-2 text-lg text-navy placeholder:text-navy/45 focus:border-blue focus:outline-none";

  return (
    <section id="quote" className="glow-bg overflow-hidden bg-night px-5 py-24 text-sheet lg:px-8 lg:py-32">
      <div className="mx-auto max-w-[80rem]">
        <h2 data-split className="text-[clamp(2.6rem,7vw,5.5rem)] font-extrabold">Get a free quote</h2>
        <p data-reveal className="mt-4 max-w-[36rem] text-xl text-sheet/85">
          A few lines are enough. Say what your business does and what is slowing it down, and we will suggest where to start.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <form
            noValidate
            onSubmit={(e) => { e.preventDefault(); if (check()) window.location.href = whatsappUrl(message); }}
            data-reveal="left"
            className="on-paper rounded-3xl bg-sheet px-6 py-8 text-navy shadow-[0_30px_80px_-30px_rgba(0,0,0,.6)] sm:px-10 sm:py-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block font-bold" htmlFor="q-name">
                Your name
                <input id="q-name" name="name" autoComplete="name" required aria-invalid={!!error} aria-describedby={error ? "q-error" : undefined}
                  value={q.name} onChange={set("name")} className={field} />
              </label>
              <label className="block font-bold" htmlFor="q-phone">
                Phone or WhatsApp number
                <input id="q-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={q.phone} onChange={set("phone")} className={field} />
              </label>
            </div>
            {error && <p id="q-error" role="alert" className="mt-2 font-bold text-ink">{error}</p>}

            <fieldset className="mt-8">
              <legend className="font-bold">What do you need?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {needs.map((n) => (
                  <label key={n} className="cursor-pointer">
                    <input type="radio" name="need" value={n} checked={q.need === n} onChange={set("need")} className="peer sr-only" />
                    <span className="block rounded-full border-2 border-navy px-4 py-2 font-bold peer-checked:bg-navy peer-checked:text-sheet peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue">
                      {n}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="mt-8 block font-bold" htmlFor="q-about">
              About the project
              <textarea id="q-about" name="about" rows={4} value={q.about} onChange={set("about")}
                placeholder="For example: I run a medical shop and want billing with stock." className={`${field} resize-y`} />
            </label>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              {/* A real link, so it works without pop-ups and opens the WhatsApp app on phones */}
              <a
                id="q-send"
                href={whatsappUrl(message)}
                target="_blank"
                rel="noopener"
                onClick={(e) => { if (!check()) e.preventDefault(); else setStatus("WhatsApp is opening with your message. Press send there."); }}
                className="btn-gold"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" /></svg>
                Send on WhatsApp
              </a>
              {site.email && (
                <a id="q-email" href={`mailto:${site.email}?subject=${encodeURIComponent("Quote request: " + q.need)}&body=${encodeURIComponent(message)}`}
                  onClick={(e) => { if (!check()) e.preventDefault(); }}
                  className="py-2 font-bold underline decoration-blue decoration-2 underline-offset-4">
                  Email it
                </a>
              )}
              <button type="button" id="q-copy" onClick={copy} className="py-2 font-bold underline decoration-blue decoration-2 underline-offset-4">
                Copy the message
              </button>
            </div>
            <p className="mt-4 min-h-[1.6em]" role="status" aria-live="polite">{status || "Opens WhatsApp with your details filled in."}</p>
          </form>

          <div data-reveal="right">
            <p className="font-bold">What we will receive</p>
            <pre id="q-preview" className="mt-3 whitespace-pre-wrap rounded-2xl rounded-tl-none bg-[#16304a] px-5 py-4 font-body text-[1.02rem] leading-relaxed text-sheet">{message}</pre>
            <p className="mt-6">
              Or message us directly on WhatsApp at{" "}
              <a href={whatsappUrl()} target="_blank" rel="noopener" className="whitespace-nowrap font-bold underline decoration-sky decoration-2 underline-offset-4">{site.whatsappDisplay}</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
