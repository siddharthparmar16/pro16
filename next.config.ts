import type { NextConfig } from "next";
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig();
const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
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
