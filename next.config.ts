import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

/**
 * Two build targets:
 * - `npm run build`        → Node app (.next/standalone, server.js) for cPanel "Setup Node.js App".
 * - `npm run build:static` → plain HTML/CSS/JS in `out/`, upload to public_html (no Node needed).
 *   Static export can't run the image optimizer, Cache Components or Partial Prefetching,
 *   so those are switched off for that target.
 */
const isStatic = process.env.STATIC_EXPORT === "1";

// CloudLinux cPanel Node.js Selector symlinks ./node_modules -> ../nodevenv/<app>/<ver>/lib/node_modules.
// Turbopack needs its root set to the parent home directory so it can resolve packages through that symlink.
const nodeModulesPath = path.join(process.cwd(), "node_modules");
const isSymlinkedNodeModules =
  fs.existsSync(nodeModulesPath) && fs.lstatSync(nodeModulesPath).isSymbolicLink();
const turbopackRoot = isSymlinkedNodeModules ? path.resolve(process.cwd(), "..") : undefined;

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
    ...(process.env.NEXT_BUILD_CPUS
      ? {
          cpus: Math.max(1, Number.parseInt(process.env.NEXT_BUILD_CPUS, 10) || 1),
          memoryBasedWorkersCount: false,
          staticGenerationMaxConcurrency: 1,
          staticGenerationMinPagesPerWorker: 1000,
          staticGenerationRetryCount: 3,
        }
      : {}),
  },
  turbopack: {
    ...(turbopackRoot ? { root: turbopackRoot } : {}),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
