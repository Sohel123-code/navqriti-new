# Architecture and maintenance

## Application boundaries

This folder contains the original NavQriti website. Vite generates an HTML document containing the page content and its critical asset hints for every canonical path. All routes share the same client navigation, content sources and design system.

```text
public/                  URL-addressed images, fonts/licences, video, models, vendor runtime
src/
  main.jsx               Hydrate prerendered content or mount the requested route
  entry-server.jsx       Build-time rendering of each registered page
  site.css               Shared stylesheet entry and cascade order
  App.jsx                Route state, shared shell, motion preferences, lazy form
  design-system.css      Shared typography, colour, spacing and responsive decisions
  home-theme.css         Dark homepage surfaces, contrast and pointer feedback
  hero-layout.css        Screen-filling opening sections and measured navbar offset
  index.css              Base/home component styles
  mobile.css             Older component-specific responsive rules
  *.css                  Page and feature styles, imported by their owner
  pages/                 Route composition and cached lazy import loaders
  components/
    layout/              Navbar, dropdowns, mobile dialog, footer, route transition
    hero/                Copy, posters and optional visual backgrounds
    sections/            Homepage: About, Technology, StorySlides, Industries
    offerings/           Reusable cards, hero, pathways and visual compositions
    forms/               Contact email draft and cookie preferences
    ui/                  Shared reveal, buttons, ribbon and scene boundary
    cards/               Existing card/stage components, including earlier designs
  data/                  Routes, navigation, organisation and offering copy, policies
  hooks/                 Viewport, scene readiness, cycling, scrolling lifecycles
  animations/
    reveal.js            Shared fail-safe entrance observer
    MotionPreferenceContext.js
    gsap/                Existing hero/parallax helpers (some use native APIs)
    framer/              Existing motion presets
  three/
    scenes/              Scene construction, render loop, observers and disposal
    objects/             Geometry helpers
    shaders/             GLSL source
tests/                   Production browser regressions
docs/                    Maintainer, design, performance and deployment guides
scripts/                 Reproducible performance measurement
dist/                    Generated deployable output; ignored by Git
```

Older components such as `CTA`, `Impact`, `VisionMission` and unused animation helpers are retained as prior designs, not mounted by the current homepage. Check the page composition before editing a similarly named component. Generated test output, caches, `node_modules` and `dist` are ignored. User reference captures and company source documents outside this folder are not public assets.

## Route inventory

| URL | Owner | Content source / function |
| --- | --- | --- |
| `/` | `Home.jsx` | Hero, frontiers, company introduction and name, Discover/Create/Deploy slides, industries |
| `/about` | `About.jsx` | `data/organisation.js`; identity, values, vision, mission, journey |
| `/artificial-intelligence` | `ArtificialIntelligence.jsx` | `data/aiPageContent.js`; ecosystem, capabilities, audiences, learning flow |
| `/research-technology` | `ResearchTechnology.jsx` | Research domains, illustrative field and collaboration |
| `/products` | `Products.jsx` | `data/offerings.js`; four product/pathway entries |
| `/products/deeptech-career-compass` | `OfferingDetail.jsx` | School discovery pathway |
| `/products/nxtmove` | `OfferingDetail.jsx` | Skills and industry-readiness pathway |
| `/services` | `Services.jsx` | Six service areas |
| `/platforms` | `Platforms.jsx` | Four platform directions, with status qualifications |
| `/platforms/nyeras-lms` | `OfferingDetail.jsx` | Nyeras LMS direction |
| `/solutions` | `InstitutionalSolutions.jsx` | Institutional cards and capability disclosures |
| `/partnerships` | `Partnerships.jsx` | Collaboration routes and proposal enquiry |
| `/contact` | `Contact.jsx` | Four enquiry categories and official email |
| `/privacy-policy` | `Legal.jsx` | Approved `data/legalContent.js` text |
| `/terms` | `Legal.jsx` | Approved terms text |
| `/cookie-preferences` | `Legal.jsx` + `CookiePreferences.jsx` | Policy and functional storage controls |

`data/routes.js` is shared by the router and Vite static-entry generator. `/ai` and `/quantum` are legacy redirects. Unknown client paths use `ModulePage`. Add a future route to the route registry, `pageLoaders.js`, the App lazy-page map and navigation as appropriate. Build and test its direct URL as well as a client-side link.

## Navigation and page lifecycle

`RouteTransition` intercepts unmodified same-origin navigation, preloads the destination module on link intent, waits for it, then crossfades a lightweight cover. It preserves query strings, anchors, history and scroll positions. `App` renders one themed shared navbar and footer. On phones the menu is a native dialog with grouped disclosures; desktop dropdowns support keyboard dismissal.

Home and Contact are lazy routes as well as the larger detail pages. The contact form loads when opened. Every route and the enquiry dialog use the native cursor. Individual controls provide hover and focus feedback. Dialog locking lives in `useLenis`, which observes native open attributes and DOM removal to restore scrolling. Lenis loads on desktop for wheel scrolling. Phones use native scrolling.

On a direct visit, the browser receives the shared header, page sections and footer as HTML. The build renders the same React components used by the client. The root's `data-page` attribute records the canonical path. On a match, the browser loads the page module and calls `hydrateRoot`, attaching handlers to the existing elements. Browser preferences and the contact enquiry query use stable initial snapshots during hydration. The Vite development server renders these entries on request so changes appear on refresh. The mobile drawer populates when first opened, and desktop dropdown links render when expanded.

On a client-only mobile visit to Home, the hero renders first and the remaining sections follow in the next task. Slideshow images load near the viewport. `useMediaQuery` shares subscriptions, and hover-only letter spans appear on capable pointers. Performance measurements and repeatable audit commands are in [Performance](performance.md).

## Content and editing map

- Public email: `data/contact.js`, currently **info@nyeras.com**. Do not duplicate addresses in components.
- Main menu: `data/navigation.js`; footer columns: `components/layout/Footer.jsx`.
- Organisation, values, institutions, partnership types: `data/organisation.js`.
- Product/service/platform inventory and qualifications: `data/offerings.js`. The removed AI prototyping product must not be reintroduced through a copied card; legitimate prototyping services remain.
- AI sections: `data/aiPageContent.js` and concise page-level copy in `ArtificialIntelligence.jsx`.
- Research domain presentation: `ResearchDomainTicker` and the research page's content imports.
- Home frontiers: `data/solutions.js`; hero sentence: `components/hero/HeroText.jsx`.
- Legal clauses and dates: `data/legalContent.js`. Preserve approved content; document editorial changes separately.
- CSS: update shared sizes/spacing in `design-system.css`, then component-specific layout in its scoped stylesheet. Avoid new global selectors in lazy page CSS.

## Media and interactions

Keep each GPU module behind a lazy import and `useSceneReady`. Mobile hardware, coarse pointers and compact viewports use the lightweight rendering path. `FrontierIllustration.jsx` supplies the three homepage diagrams and the orbital artwork in the research hero. `QuantumFieldFallback.jsx` redraws from the lab's phase and mode state. The AI ribbon uses its existing image data and a visibility-aware timer on mobile. `SceneBoundary` isolates scene failures. Desktop loops suspend when offscreen or hidden and release their resources on unmount. See the [mobile artwork inventory](performance.md#mobile-artwork).

The AI orb's vendor runtime uses a bounded detached scene cache on desktop because the vendor can finish asynchronous model loading after a route changes. It pauses when detached. The AI capability ribbon retains its content controls; research domains now use compact image tabs and a detail panel. The quantum field is an illustration, not a validated quantum simulator.

The homepage uses `components/sections/StorySlides.jsx` and `story-slides.css` for its Discover/Create/Deploy slideshow at `#vision-mission`. It uses the same container, section heading scale and vertical padding as the surrounding homepage sections. Desktop stage selectors and the active caption share the left column, opposite a framed illustration. On phones the selectors span the full width above the caption and artwork. The slides share grid tracks to keep the layout steady as they rotate. Keyboard arrows select a slide. Play and pause control the two-second rotation when motion is enabled.

Footer particles are imported only near the footer on capable desktop devices. The static signature is used on phones/reduced-motion views. Footer links remain normal HTML.

## Privacy and enquiry behaviour

Contact form validation prepares a `mailto:` draft; it **does not send an enquiry** or save it to a backend. The visitor reviews and sends it in their email application. Test form layout without submitting a real message. A future API integration will require server validation, delivery monitoring and corresponding policy updates.

`data/privacyPreferences.js` owns `navqriti:privacy:v1` and `navqriti:motion:v1`. Functional consent permits remembered motion preference. Rejecting functional storage removes the saved preference. Analytics and marketing integrations are currently absent and cannot be enabled by the controls. Storage failures are caught, leaving the site usable. Do not add trackers before updating enforcement and the published inventory.

## Validation workflow

Run `npm run lint`, `npm run build`, then `npm run test:ui`. Tests use the production preview server and installed Chrome. See `performance.md` for repeatable performance checks and `deployment.md` for hosting requirements. Tests cover layout and interactions; they complement visual review and physical iOS/Android checks rather than certifying every device.

## Compact research domains and removed campaign

`ResearchDomainTicker.jsx` retains its import name for compatibility but now renders four visible image tabs with a single detail panel. All domain descriptions, capabilities, focus areas and qualification notes come from `data/researchContent.js`. Arrow keys, Home/End and native disclosures work without a GPU. Auto-cycle is six seconds and pauses for keyboard focus or expanded focus details. Styles live in `research-interactions.css`; the section title is capped at 36 px, tabs at 16 px and panel titles at 24 px.

The shared `OfferingClose` component and all six page-composition references were removed (eight routes including detail URLs). Do not reintroduce the duplicate campaign; the shared header/footer already provide Contact navigation.
