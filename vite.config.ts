// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isGitHubPages = process.env["GITHUB_PAGES"] === "true";
const pagesBasePath = process.env["PAGES_BASE_PATH"] || "/setia-tour-transport/";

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
            { path: "/admin/paket-wisata/bromo-midnight" },
            { path: "/admin/paket-wisata/batu-fullday" },
            { path: "/admin/paket-wisata/bromo-2h1m" },
            { path: "/admin/paket-wisata/batu-2h1m" },
            { path: "/admin/paket-wisata/bromo-3h2m" },
            { path: "/admin/paket-wisata/batu-pantai-4h3m" },
            { path: "/admin/paket-wisata/batu-3h2m" },
            { path: "/admin/paket-wisata/bromo-4h3m" },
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
