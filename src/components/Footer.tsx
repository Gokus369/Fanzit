import Logo from "./Logo";
import { site, helloUrl } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-deep px-5 pb-28 pt-16 text-sheet lg:px-8 lg:pb-12">
      <div className="mx-auto max-w-[80rem]">
        <div className="flex flex-wrap items-start justify-between gap-10 border-b border-white/10 pb-12">
          <div data-reveal>
            <p className="flex items-center gap-2 font-display text-2xl font-bold"><Logo className="h-8 w-8" />{site.name}</p>
            <p className="mt-2 text-sheet/70">Websites, mobile apps and business software.</p>
          </div>
          <nav data-reveal aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2">
            <a className="py-1 text-sheet/80 transition-colors hover:text-sky" href="#services">Services</a>
            <a className="py-1 text-sheet/80 transition-colors hover:text-sky" href="#process">Process</a>
            <a className="py-1 text-sheet/80 transition-colors hover:text-sky" href="#work">Our work</a>
            <a className="py-1 text-sheet/80 transition-colors hover:text-sky" href="#questions">Questions</a>
            <a className="py-1 text-sheet/80 transition-colors hover:text-sky" href="#quote">Get a free quote</a>
          </nav>
          <p data-reveal>
            WhatsApp{" "}
            <a href={helloUrl} target="_blank" rel="noopener" className="whitespace-nowrap font-bold text-sky underline underline-offset-4">{site.whatsappDisplay}</a>
          </p>
        </div>
        <p aria-hidden="true" data-reveal="fade"
          className="select-none pt-8 text-center font-display text-[clamp(4rem,19vw,16rem)] font-extrabold leading-none tracking-tighter text-white/[0.06]">
          Fanzcit
        </p>
        <p className="mt-4 text-center text-sm text-sheet/50">© {new Date().getFullYear()} {site.name}. Pictures show sample data.</p>
      </div>
    </footer>
  );
}
