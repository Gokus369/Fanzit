import type { NextConfig } from "next";

// Static export: the whole site is plain files in /out, so it can be hosted
// free on GitHub Pages, Cloudflare Pages or any static host, with no server.
//
// GitHub Pages serves a project site from a subfolder (/Fanzit), so the build
// there sets PAGES_BASE_PATH. Locally and on a custom domain it stays empty.
const base = process.env.PAGES_BASE_PATH || "";

const config: NextConfig = {
  output: "export",
  basePath: base,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  env: { NEXT_PUBLIC_BASE_PATH: base },
};

export default config;
