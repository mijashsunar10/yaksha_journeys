import type { NextConfig } from "next";

/**
 * Two build targets:
 * - `npm run build`        → Node app (.next/standalone, server.js) for cPanel "Setup Node.js App".
 * - `npm run build:static` → plain HTML/CSS/JS in `out/`, upload to public_html (no Node needed).
 *   Static export can't run the image optimizer, Cache Components or Partial Prefetching,
 *   so those are switched off for that target.
 */
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStatic
    ? {
        output: "export",
        trailingSlash: true, // /credits → /credits/index.html, which Apache serves directly
        images: { unoptimized: true },
      }
    : {
        output: "standalone",
        cacheComponents: true,
        partialPrefetching: true,
      }),
  experimental: {
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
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
