import { createServer, defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import compression from "compression";
import { routes, routeAliases } from "./src/data/routes.js";
import { homePosterSizes, homePosterSrcSet, tabletPosterMedia, tabletPosterSizes, tabletPosterSrcSet } from "./src/data/homePoster.js";

// Preload only the requested route and its static dependencies. Optional GPU
// scenes and other routes stay lazy; the browser can fetch critical files before
// React boots instead of discovering them one JavaScript response at a time.
const routeModules = {
  home: "Home", about: "About", research: "ResearchTechnology",
  ai: "ArtificialIntelligence", products: "Products", services: "Services",
  platforms: "Platforms", "offering-detail": "OfferingDetail",
  solutions: "InstitutionalSolutions", partnerships: "Partnerships",
  contact: "Contact", legal: "Legal",
};

const firstPaintStyles = {
  home: ["story-slides.css"],
  about: ["offerings.css", "organisation.css"],
  ai: ["ai-capability-ribbon.css", "ai.css"],
  research: ["quantum.css", "research-interactions.css"],
  products: ["components/offerings/audience-ecosystem.css", "offerings.css"],
  services: ["offerings.css"], platforms: ["offerings.css"], "offering-detail": ["offerings.css"],
  solutions: ["components/offerings/expanded-cards.css", "offerings.css", "organisation.css"],
  partnerships: ["offerings.css", "organisation.css"],
  contact: ["contact.css"], legal: ["legal.css"],
};
const withMarkup = (html, path, markup) => html.replace('<div id="root"></div>',
  () => `<div id="root" data-page="${path}">${markup}</div>`);

function routeHints(route, bundle) {
  const target = Object.values(bundle).find(file => file.type === "chunk" &&
    [file.facadeModuleId, ...file.moduleIds].some(id =>
      id?.replaceAll("\\", "/").endsWith(`/src/pages/${routeModules[route.kind]}.jsx`)));
  const modules = new Set();
  const styles = new Set();
  const visit = file => {
    if (!file || file.type !== "chunk" || modules.has(file.fileName)) return;
    modules.add(file.fileName);
    file.viteMetadata?.importedCss?.forEach(css => styles.add(css));
    file.imports.forEach(name => visit(bundle[name]));
  };
  visit(target);
  // The entry stylesheet already appears in index.html. Keep route overrides
  // after it, using the same URLs as Vite so they are not downloaded twice.
  Object.values(bundle).filter(file => file.type === "chunk" && file.isEntry)
    .forEach(file => file.viteMetadata?.importedCss?.forEach(css => styles.delete(css)));
  const links = [...styles].map(name => `<link rel="stylesheet" crossorigin href="/${name}">`);
  const priority = route.kind === "home" ? ' fetchpriority="low"' : "";
  modules.forEach(name => {
    if (!bundle[name].isEntry) links.push(`<link rel="modulepreload" crossorigin${priority} href="/${name}">`);
  });
  return links.join("\n");
}

function hintHeroImage(html, route) {
  const links = [];
  const poster = route.kind === "home" ? ["hero/navqriti-orbit", 650]
    : route.kind === "ai" ? ["ai/orb-poster", 767] : null;
  if (poster) {
    const responsive = route.kind === "home" ? ` imagesrcset="${homePosterSrcSet}" imagesizes="${homePosterSizes}"` : "";
    links.push(`<link rel="preload" as="image" type="image/webp" fetchpriority="high" href="/images/${poster[0]}-mobile.webp"${responsive} media="(max-width: ${poster[1]}px)">`);
    // The wider picture uses the same source on landscape and large screens.
    // Describe the tablet candidates on that preload to avoid a second download.
    if (route.kind === "home") {
      links.push(`<link rel="preload" as="image" type="image/webp" fetchpriority="high" imagesrcset="${tabletPosterSrcSet}" imagesizes="${tabletPosterSizes}" media="${tabletPosterMedia}">`);
    }
    const wideMedia = route.kind === "home"
      ? "(min-width: 651px) and (max-width: 767px), (min-width: 651px) and (orientation: landscape), (min-width: 1025px)"
      : `(min-width: ${poster[1] + 1}px)`;
    links.push(`<link rel="preload" as="image" type="image/webp" fetchpriority="high" href="/images/${poster[0]}.webp" media="${wideMedia}">`);
  }
  return links.length ? html.replace(/<meta name="viewport"[^>]*>/, tag => tag + "\n" + links.join("\n")) : html;
}

export default defineConfig({
  plugins: [react(), {
    name: "detail-page-entries",
    enforce: "post",
    async transformIndexHtml(html, ctx) {
      if (!ctx.server) return html;
      const path = new URL(ctx.originalUrl ?? ctx.path, "http://localhost").pathname.replace(/\/$/, "") || "/";
      const route = routes.find(entry => entry.path === path);
      if (!route) return html;
      const { renderPage } = await ctx.server.ssrLoadModule("/src/entry-server.jsx");
      const styles = ["components/ui/text-effects.css", ...firstPaintStyles[route.kind]].map(file =>
        `<link rel="stylesheet" href="/src/${file}?direct">`).join("\n");
      return withMarkup(hintHeroImage(html, route), path, await renderPage(path)).replace("</head>", styles + "\n</head>");
    },
    configureServer(server) {
      server.middlewares.use(compression({ level: 4 }));
    },
    configurePreviewServer(server) {
      // Vite's SPA fallback otherwise serves the Home entry for /products,
      // even though /products/index.html exists. Match the production hosting
      // contract without redirecting or changing the public route URLs.
      const paths = new Set([...routes.map(route => route.path), ...Object.keys(routeAliases)]);
      server.middlewares.use((req, _res, next) => {
        const url = new URL(req.url, "http://localhost");
        const path = url.pathname.replace(/\/$/, "");
        if ((req.method === "GET" || req.method === "HEAD") && path && paths.has(path)) {
          req.url = `${path}/index.html${url.search}`;
        }
        next();
      });
    },
    async generateBundle(_, bundle) {
      // Emit real entries for canonical, nested and legacy routes on static hosts.
      const home = bundle["index.html"];
      if (!home) return;
      const shell = String(home.source);
      const renderer = await createServer({
        configFile: false, appType: "custom", cacheDir: "node_modules/.vite-prerender", plugins: [react()],
        server: { middlewareMode: true, hmr: false, watch: null, ws: false },
        optimizeDeps: { noDiscovery: true, include: [] },
      });
      const markup = new Map();
      try {
        const { renderPage } = await renderer.ssrLoadModule("/src/entry-server.jsx");
        for (const { path } of routes) markup.set(path, await renderPage(path));
      } finally {
        await renderer.close();
      }
      for (const route of routes) {
        let source = hintHeroImage(shell, route).replace("</head>", `${routeHints(route, bundle)}\n</head>`);
        if (route.kind === "home") {
          // HTML already contains the complete page. Keep its styles and poster
          // ahead of hydration in the network queue without delaying execution.
          source = source.replace(/(<script type="module")([^>]*><\/script>)([\s\S]*?)<\/head>/,
            '$3$1 fetchpriority="low"$2\n</head>');
        }
        source = withMarkup(source, route.path, markup.get(route.path));
        if (route.path === "/") { home.source = source; continue; }
        this.emitFile({ type: "asset", fileName: `${route.path.slice(1)}/index.html`, source: source
          .replace(/<title>.*?<\/title>/, `<title>NavQriti — ${route.title.replaceAll("&", "&amp;")}</title>`)
          .replace('content="#f7f7f5"', 'content="#050505"') });
      }
      for (const [alias, canonical] of Object.entries(routeAliases)) {
        const redirect = `location.replace(${JSON.stringify(canonical)} + location.search + location.hash)`;
        this.emitFile({ type: "asset", fileName: `${alias.slice(1)}/index.html`, source: `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>NavQriti — Redirecting</title><style>body{background:#050505;color:#f7f7f5;font-family:sans-serif;padding:40px}a{color:inherit}</style><script>${redirect}</script></head><body><a href="${canonical}">Continue to ${routes.find(route => route.path === canonical)?.title.replaceAll("&", "&amp;") ?? "NavQriti"}</a></body></html>` });
      }
    },
  }],
  // Prebundle browser dependencies for Vite's development preview. This keeps
  // local Lighthouse runs from measuring hundreds of individual module loads;
  // production output and runtime behaviour are unchanged.
  optimizeDeps: {
    include: ["react", "react-dom", "react-dom/client", "lucide-react", "framer-motion", "gsap", "lenis"],
    esbuildOptions: { minifyWhitespace: true, minifySyntax: true },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ["three"],
        },
      },
    },
  },
});
