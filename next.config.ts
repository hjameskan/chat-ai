import type { NextConfig } from "next";

// Served from GitHub Pages at https://hjameskan.github.io/chat-ai/
export const basePath = "/chat-ai";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  // GitHub Pages has no image optimisation server.
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // cacheComponents / partialPrefetching are not supported with `output: "export"`.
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
