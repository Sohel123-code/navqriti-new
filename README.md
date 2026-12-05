# NavQriti website

The original React/Vite website. The sibling `nav 2` project is separate and is not a build input. All work remains local until the owner publishes it.

## Run and validate

Use Node.js 22.12+ or a newer supported LTS. Browser tests use installed Google Chrome.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run test:ui
npm run test:performance
npm run preview
```

Build before running production tests. Deploy the generated `dist/` directory to a static host that serves directory indexes. Every canonical route gets an HTML entry; legacy `/ai` and `/quantum` redirect to the canonical pages.

## Maintainer guides

Start with the **[complete project handbook](docs/PROJECT_GUIDE.md)** for setup, technology stack, implementation scope and the full documentation map.

| Guide | Contents |
| --- | --- |
| [Design system](docs/design-system.md) | Roboto, semantic sizes, colours, spacing, responsive and motion rules |
| [Architecture](docs/architecture.md) | Folder ownership, every route, content map, interactions, privacy and contact |
| [Content editing](docs/content-editing.md) | Exact copy and asset locations, adding routes, contact and legal updates |
| [Components and animation](docs/components-and-animation.md) | Active components, interfaces, state, motion timings, device fallbacks and cleanup |
| [Performance](docs/performance.md) | Loading strategy, test procedure, measurements and practical limits |
| [Testing and troubleshooting](docs/testing-and-troubleshooting.md) | Browser coverage, manual checks, debugging and release evidence |
| [Deployment](docs/deployment.md) | Installation, hosting, caching, deep links and release checks |
| [Component references](docs/component-references.md) | Historical supplied visual/component references |

## Current implementation

- Shared visual tokens live in `src/design-system.css`. Roboto uses a small preloaded UI subset and an on-demand face for additional Latin characters.
- Routes and menus are defined in `src/data/routes.js` and `src/data/navigation.js`. All page modules are lazy-loaded through `src/pages/pageLoaders.js`.
- All pages, including Home, use the dark theme. The brief homepage hero retains letter-hover feedback. Shared entrance reveals settle fully opaque; text is not hidden again by scroll position.
- Optional desktop 3D scenes wait for viewport proximity and idle time. Phones retain content and controls with posters, vectors and gradients.
- Home uses `StorySlides` for the Discover/Create/Deploy showcase; the older company-film component is no longer mounted.
- Homepage order: Hero → Technology frontiers → Company introduction and name → Discover/Create/Deploy → Collaboration. The introduction separates the two showcases.
- Research domains use four compact image tabs, capability cards and a research-focus disclosure. Auto-cycling pauses for keyboard interaction or an open disclosure.
- The repeated “Bring your next idea into focus” closing campaign is removed from all consumers. Contact remains in the shared header/footer.
- The Products page has four entries; the AI prototyping product card is removed. Prototyping remains a legitimate service/capability elsewhere.
- The shared dark footer has a small right-aligned signature.
- Public email: **info@nyeras.com**. The form prepares a mail draft; it does not send or store enquiries on a server.
- Approved legal content lives in `src/data/legalContent.js`. Optional functional consent controls saved motion settings; no analytics or advertising integration is enabled.

## Source boundaries

Keep code, tests, documentation and the lockfile in version control. Generated `dist/`, dependencies, `test-results/`, logs and secrets are ignored. Company documents and reference videos outside this app are not public deployment assets. No commits or GitHub pushes are performed by the launch cleanup.
