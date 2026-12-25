"use client";

import { useEffect, useState } from "react";
import { helloUrl } from "@/lib/site";

/** Keeps WhatsApp one tap away on phones. Hides while the quote form is on screen. */
export default function MobileBar() {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const el = document.getElementById("quote");
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-navy px-4 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 transition-transform duration-300 lg:hidden ${hide ? "translate-y-full" : ""}`}>
      <a href={helloUrl} target="_blank" rel="noopener" tabIndex={hide ? -1 : 0}
        className="flex items-center justify-center gap-2 rounded-full bg-gold py-3 text-lg font-bold text-navy">
        Get a free quote on WhatsApp
      </a>
    </div>
  );
}
