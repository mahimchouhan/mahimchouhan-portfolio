import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // static site: deploy the `out/` folder anywhere (Vercel, Netlify, GitHub Pages)
  images: { unoptimized: true }, // screenshots are already optimised WebP
};

export default nextConfig;
