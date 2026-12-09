import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export ensures 100% compatibility with both Vercel and Cloudflare Pages
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
