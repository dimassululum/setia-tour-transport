// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const pagesBasePath = process.env.PAGES_BASE_PATH || "/tour-and-travel/";

export default defineConfig({
  ...(isGitHubPages
    ? {
        nitro: false,
        vite: {
          base: pagesBasePath,
        },
      }
    : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(isGitHubPages
      ? {
          pages: [
            { path: "/admin/paket-wisata/bromo" },
            { path: "/admin/paket-wisata/eksplor-wisata-malang" },
            { path: "/admin/paket-wisata/pantai-sine" },
            { path: "/admin/paket-wisata/custom-trip" },
          ],
          prerender: {
            enabled: true,
            autoStaticPathsDiscovery: true,
            crawlLinks: true,
          },
          spa: {
            enabled: true,
            maskPath: "/?spa=1",
            prerender: {
              outputPath: "/404",
            },
          },
        }
      : {}),
  },
});
