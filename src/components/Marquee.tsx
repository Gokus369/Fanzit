const items = [
  "Fixed price in writing",
  "Websites",
  "You own the code",
  "Mobile apps",
  "Working demos as we build",
  "Business software",
  "Support after launch",
  "Online marketplaces",
];

/** A slow ribbon of what we build and promise, between the film and the price list. */
export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-8 pr-8 font-display text-2xl font-bold tracking-tight lg:text-3xl">
          {t}
          <svg viewBox="0 0 30 30" className="h-5 w-5 shrink-0" aria-hidden="true">
            <path d="M15 4 28 11 15 18 2 11z" fill="currentColor" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-wrap relative overflow-hidden border-y border-navy/20 bg-gold py-5 text-navy">
      <div className="marquee">{row(false)}{row(true)}</div>
    </div>
  );
}
