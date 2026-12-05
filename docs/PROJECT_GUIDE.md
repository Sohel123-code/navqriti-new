# NavQriti project handbook

Maintainer documentation for **navqriti-website**, reviewed on **5 December 2026**. Use the guides below for the implementation, design specifications, operating instructions and release checks.

## Documentation map

| Guide | What it covers |
| --- | --- |
| [Architecture](architecture.md) | Folder structure, all 16 routes, page ownership, navigation lifecycle and data boundaries |
| [Design system](design-system.md) | Roboto, sizes, weights, colours, responsive spacing, accessibility and dark theme |
| [Content editing](content-editing.md) | Where to change copy, menus, images, offerings, legal content and contact details |
| [Components and animation](components-and-animation.md) | Active components, reusable interfaces, visual effects, timers, fallbacks and cleanup |
| [Performance](performance.md) | Lazy loading, device budgets, recorded local measurements and their limitations |
| [Testing and troubleshooting](testing-and-troubleshooting.md) | Test coverage, manual review, common failures and fixes |
| [Deployment](deployment.md) | Installation, static hosting, caching, deep links and release procedure |
| [Component references](component-references.md) | Historical design references and supplied Framer component sources |

## Product and implementation scope

NavQriti presents its organisation, AI capabilities, research domains, products, services, platforms, institutional solutions and partnership opportunities. Visitors explore these offerings and prepare an enquiry to **info@nyeras.com**. The site includes Privacy Policy, Terms of Use and Cookie Preferences pages.

The site runs on static hosting. All 16 canonical pages include their content in the first HTML response. React attaches interactions in the browser and loads subsequent pages from split bundles. Content lives in the repository. Enquiries open a draft in the visitor’s email application, which handles delivery. The research field illustrates quantum concepts.

## Technology stack

`package.json` specifies compatible version ranges; `package-lock.json` records the resolved versions used by `npm ci`.

| Technology | Declared range | Responsibility |
| --- | --- | --- |
| React / React DOM | `^19.2.0` | Components, state, lazy route composition |
| Vite | `^7.2.2` | Development server, bundled assets, static route entry generation |
| Three.js | `^0.180.0` | Optional desktop scenes and shaders |
| Framer Motion | `^12.23.24` | Selected detail-page component transitions; headline hover uses native CSS |
| GSAP | `^3.13.0` | Existing animation utilities |
| Lenis | `^1.3.15` | Optional desktop smooth scrolling |
| Lucide React | `^0.468.0` | Interface icons |
| Roboto variable font | `^5.3.0` package; self-hosted WOFF2 | Shared typography |
| Playwright | `^1.65.1` | Production-preview browser checks |
| ESLint | `^9.39.0` | JavaScript/React static checks |

There is no React Router or CSS framework. `App.jsx`, `RouteTransition.jsx`, the route registry and plain scoped CSS implement those responsibilities.

## First run

Run commands from `navqriti-website`, not its parent directory. Use Node.js 22.12+ or a newer supported LTS, npm and installed Google Chrome for the test configuration.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, normally `http://127.0.0.1:5173`. Stop with Ctrl+C. No `.env` file or credentials are needed. The production preview normally uses port 4173; automated tests reserve 4191. The terminal URL is authoritative if a default development port is occupied.

```sh
npm run lint
npm run build
npm run test:ui
npm run preview
```

Build after source changes before testing: Playwright serves `dist`, not the live source. The build emits 16 canonical route entries and two legacy redirects. `npm run test:performance -- 3` runs repeated local measurements; see its dedicated guide before interpreting the numbers.

## Application lifecycle

1. `index.html` sets the dark surface, preloads the self-hosted font and links the shared stylesheet. The production build adds each route’s module and style hints plus responsive Home and AI poster preloads.
2. `src/entry-server.jsx` renders each registered route during the build. `main.jsx` detects the device tier and hydrates an existing page when its route matches the address. The client can also mount the app when a host supplies a generic fallback entry.
3. `App.jsx` selects the route and renders one shared navbar/footer. Page chunks and the enquiry form are lazy imports.
4. Real links support native browser behaviour. For internal route changes, `RouteTransition` preloads on intent, crossfades the cover, updates history and restores the correct scroll position.
5. HTML content renders independently of decorative scenes. Near-viewport, idle scheduling enables supported visuals; phones use lighter artwork and native scrolling.
6. Local React state controls tabs, menus, disclosures and slides. Only privacy settings and optionally motion preference are persisted in local storage.

For the full route table and folder tree, use [Architecture](architecture.md). `src/data/routes.js` is the source of truth shared with the Vite entry generator. Editing menus alone does not create a page.

## Visual and content rules

- All pages use dark backgrounds with readable white and grey text. The homepage theme is scoped in `home-theme.css`; card accents elsewhere use violet and cyan.
- Use the shared Roboto and semantic size tokens rather than adding a font or isolated heading size.
- The homepage hero is intentionally brief: “Creating what’s next.”, one service sentence and one explore link. The hover effect remains on the headline; duplicate eyebrow and bottom tagline copy were removed.
- Preserve content qualifications and official company wording. Do not add prices, unverified claims, duplicate closing campaigns or unsupported product availability.
- Prefer short card descriptions and expandable details over long paragraphs. Maintain meaningful headings and native links.
- Keep the mobile interface in normal document flow. Do not hide overflow to disguise overlapping text.

## Operational boundaries

The official email is configured in `src/data/contact.js`. Privacy storage is owned by `src/data/privacyPreferences.js`; no analytics or advertising integration is currently enabled. Frontend environment variables are public and must never contain secrets. Source documents, recordings, dependency folders and test output are not content-upload destinations.

Files inside `public/` are copied to `dist` even when not currently rendered. Review public assets for release size, permission and relevance. Reference URLs in comments or documentation are provenance, not instructions to load those remote modules at runtime. The AI orb uses the locally bundled vendor runtime; verify its network behaviour and asset rights as part of deployment review.

## Handover and release

1. Review the content map, contact details, legal dates and product statuses with the content owner.
2. Run lint, build and browser checks, then inspect current screenshots.
3. Check physical iOS/Android devices and the target hosting environment. Emulated browser tests do not certify all devices.
4. Confirm direct URL refreshes, compressed responses, cache rules, HTTPS and intended 404 behaviour.
5. Measure the deployed site. Historical localhost numbers are not current production performance guarantees.
6. Deploy only `dist/`, retain the previous release for rollback and smoke-test the deployed routes.

The local maintenance work does not commit, push to GitHub or publish the site. The owner controls release. Keep this handbook and the linked guides updated whenever route ownership, content sources, dependencies, visual behaviour or data collection changes.
