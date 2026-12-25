import Logo from "./Logo";

const links = [
  ["#services", "Services"],
  ["#process", "Process"],
  ["#work", "Work"],
  ["#questions", "Questions"],
];

export default function Header() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 h-14 text-sheet">
      <span aria-hidden="true" className="read-bar absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-gold via-sky to-glow" />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-sheet focus:text-navy focus:px-3 focus:py-2 focus:rounded">
        Skip to content
      </a>
      <div className="mx-auto flex h-full max-w-[80rem] items-center justify-between px-5 lg:px-8">
        <a href="#top" aria-label="Fanzcit home" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
          <Logo className="h-7 w-7" />
          Fanzcit
        </a>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="hidden rounded-full px-3.5 py-2 text-[0.95rem] text-sheet/85 transition-colors hover:bg-white/10 hover:text-sheet md:block">
              {label}
            </a>
          ))}
          <a href="#quote" className="ml-2 rounded-full bg-gold px-4 py-2 text-[0.95rem] font-bold text-navy shadow-[0_6px_20px_-6px_rgba(245,163,0,.7)] transition-transform hover:-translate-y-0.5">
            Get a free quote
          </a>
        </nav>
      </div>
    </header>
  );
}
