import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource-variable/hanken-grotesk/index.css";
import "@fontsource-variable/caveat/index.css";
import "./globals.css";
import { site } from "@/lib/site";

const title = "Fanzcit Software Solutions: websites, apps and business software";
const description =
  "Fanzcit builds websites, mobile apps, business software and marketplaces for Indian businesses. Websites from ₹3,000, apps and software from ₹15,000. Fixed price in writing. Get a free quote on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description,
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Fanzcit: software built around how your business runs" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#0a1622", width: "device-width", initialScale: 1 };

// Runs before first paint. Turns the scroll film and animations on, unless the
// visitor prefers reduced motion (add ?motion=1 to the URL to force it on), and falls back to the plain page if the film never starts.
const boot = `(function(){try{var d=document.documentElement,f=/[?&]motion=1/.test(location.search);if(!f&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion');setTimeout(function(){if(!window.__sceneReady)d.classList.remove('motion')},6000)}catch(e){}})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  telephone: "+" + site.whatsappNumber,
  description,
  areaServed: "IN",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
