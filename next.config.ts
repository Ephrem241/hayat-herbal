import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve images as-is from /public: Vercel Image Optimization quota returns 402.
  // Source files are pre-compressed (WebP for the large cut-outs and photos).
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
