# Fanzcit website

Next.js (App Router), TypeScript, Tailwind CSS, GSAP ScrollTrigger and Lenis.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site in ./out

`next.config.ts` uses `output: "export"`, so `./out` is plain files. On Cloudflare Pages set the build command to `npm run build` and the output directory to `out`.

- All wording, prices and the WhatsApp number: `src/lib/site.ts`. Set `email` there to switch on the "Email it" button.
- The scroll scene: `src/components/SceneArt.tsx` (the 3D shop, built from layered elements), `src/lib/scene-timeline.ts` (the day, written in scroll percentages) and `src/components/Scene.tsx` (pinning, captions, reduced-motion stills).
- Colours and fonts: the `@theme` block in `src/app/globals.css`.
