# Build and deployment

## Local development

Use Node.js **22.12+** (or a newer supported LTS) and the committed npm lockfile.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run test:ui
npm run preview
```

Vite binds to `127.0.0.1` by default. The terminal prints the actual URL if a port is occupied. Use `npm run dev -- --host 0.0.0.0` only when intentionally exposing a local preview to a trusted LAN for phone testing. Development/preview servers are not production hosting services.

Browser tests require Google Chrome, or install it with `npx playwright install chrome`. They start a production preview on port 4191; keep that port free. Build again after source changes before running tests. `test-results/` holds full-page captures at 390 and 1440 px plus failure traces. It is not deployed or committed.

## Static hosting contract

The build renders all 16 canonical pages. The published site only needs the generated files. To check the deployment, use **View Page Source** on a direct visit to a nested product, the AI page and the homepage. Find the matching H1 inside `#root[data-page]` for each path. This checks the actual response independently of browser JavaScript. Rebuild after changing shared navigation, content, styles or route names.

The local Vite development server compresses text responses when the browser advertises a supported encoding. On your host, inspect a cold GET for a hashed stylesheet or JavaScript file in DevTools Network and verify `Content-Encoding`, `Cache-Control` and the negotiated protocol. The hosting service controls compression, CDN caching and HTTP/2 or HTTP/3 on the public domain.

Deploy the contents of **`dist/` only**. The build generates an `index.html` for each canonical route, including nested product/platform URLs and legacy redirect entries. The host must serve directory indexes. Verify direct visits and refreshes at `/artificial-intelligence`, `/research-technology`, `/products/nxtmove`, `/contact` and all legal pages. Hosting at the domain root is assumed by asset URLs.

Serve the generated per-route HTML before any catch-all rewrite: each contains only that route's critical module/style and poster hints. Rewriting every request to the root HTML would preload homepage resources on detail pages. Serve `/robots.txt` as plain text instead of passing it to the application fallback. Add a sitemap with the verified public domain when that domain is available.

Recommended response behaviour:

| Resource | Behaviour |
| --- | --- |
| HTML | `Cache-Control: no-cache` so releases become visible |
| `/assets/*` hashed bundles | `public, max-age=31536000, immutable` |
| Stable public fonts/images/video | modest cache lifetime or version filenames when updating |
| JS, CSS, SVG, JSON | Brotli or gzip compression |
| MP4 | correct `video/mp4` type and byte-range support |
| Fonts | correct `font/woff2` type; same-origin URL |
| Unknown routes | host-level 404 or an intentional application fallback |

Do not apply immutable year-long caching to unversioned `/images/` or `/videos/` files. A service worker is not installed, so there is no offline cache migration. Verify HTTPS and avoid mixed content. CSP must be tested against the local vendor/WebGL runtime and inline bootstrap before enforcing it; copying a restrictive policy blindly can disable required content.

## Release checks

1. Install with `npm ci`, run lint/build/browser tests and `npm audit`.
2. Inspect phone portrait and landscape, tablet, desktop and reduced-motion modes. Check actual iOS Safari and Android Chrome before launch where devices are available.
3. Check direct deep links, browser Back/Forward, refresh, dropdowns, form entry/close and footer links.
4. Verify official email, product availability/status qualifiers, legal dates and company information with the content owner.
5. Confirm homepage slideshow buttons, arrow-key navigation and all research-domain choices.
6. Run Lighthouse/WebPageTest on the deployed domain with cold cache. Local preview numbers do not include hosting latency, compression, CDN or real-device GPU behaviour.
7. Verify the enquiry button opens a correctly addressed draft. There is no backend submission success to test.
8. Retain the previous deployment for rollback. Publish only when the owner is ready; local edits do not authorize a GitHub push or deployment.

No environment secrets are required by the current frontend. Vite-exposed variables are public; never put private API keys into them. The documentation and test tools are maintenance inputs, not user-upload destinations.
