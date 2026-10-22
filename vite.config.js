import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { routes, routeAliases } from "./src/data/routes.js";

export default defineConfig({
  plugins: [react(), {
    name: "detail-page-entries",
    enforce: "post",
    generateBundle(_, bundle) {
      // Emit real entries for canonical, nested and legacy routes on static hosts.
      const home = bundle["index.html"];
      if (!home) return;
      for (const route of routes.filter(route => route.path !== "/")) {
        this.emitFile({ type: "asset", fileName: `${route.path.slice(1)}/index.html`, source: String(home.source)
          .replace(/<title>.*?<\/title>/, `<title>NavQriti — ${route.title.replaceAll("&", "&amp;")}</title>`)
          .replace('content="#f7f7f5"', 'content="#050505"') });
      }
      for (const [alias, canonical] of Object.entries(routeAliases)) {
        const redirect = `location.replace(${JSON.stringify(canonical)} + location.search + location.hash)`;
        this.emitFile({ type: "asset", fileName: `${alias.slice(1)}/index.html`, source: `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>NavQriti — Redirecting</title><style>body{background:#050505;color:#f7f7f5;font-family:sans-serif;padding:40px}a{color:inherit}</style><script>${redirect}</script></head><body><a href="${canonical}">Continue to ${routes.find(route => route.path === canonical)?.title.replaceAll("&", "&amp;") ?? "NavQriti"}</a></body></html>` });
      }
    },
  }],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ["three"],
          motion: ["gsap", "framer-motion", "lenis"],
        },
      },
    },
  },
});
