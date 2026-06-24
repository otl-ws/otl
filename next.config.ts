import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a fully static site into `out/` (no Node server needed) — deploys to
  // Cloudflare Pages as plain HTML/CSS/JS, just like the original static site.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
