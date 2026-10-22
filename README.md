# NavQriti

React website built with Vite, Three.js, GSAP, Framer Motion and Lenis. This is the original `navqriti-website` project; the alternative `nav 2` site is separate.

## Run and validate

```sh
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

Deploy the generated `dist/` directory. Vite emits HTML entries for every route in `src/data/routes.js`, including nested product/platform URLs, so direct visits and refreshes work on static hosts. The host must serve directory indexes. `/ai` redirects to `/artificial-intelligence`, preserving query strings and fragments.

## Pages

| URL | Component | Purpose |
| --- | --- | --- |
| `/` | `src/pages/Home.jsx` | Company introduction, frontiers, company film and collaboration |
| `/artificial-intelligence` | `src/pages/ArtificialIntelligence.jsx` | AI approach, five support cards, five capability pathways, audience cards and six-stage flow diagram |
| `/research-technology` | `src/pages/ResearchTechnology.jsx` | Research domains, interactive field, research-to-impact pathway and collaboration |
| `/contact` | `src/pages/Contact.jsx` | Four enquiry categories, verified email and draft-preparation form |
| `/about` | `src/pages/About.jsx` | Identity, vision, mission, name, values and research-to-impact model |
| `/products`, `/services`, `/platforms` | Corresponding pages in `src/pages` | Five products, six services and four platform directions |
| `/products/deeptech-career-compass`, `/products/nxtmove`, `/platforms/nyeras-lms` | `src/pages/OfferingDetail.jsx` | Focused product/platform detail pages |
| `/solutions`, `/partnerships` | `InstitutionalSolutions.jsx`, `Partnerships.jsx` | Institutional pathways, capabilities and collaboration proposals |
| `/privacy-policy`, `/terms`, `/cookie-preferences` | `src/pages/Legal.jsx` | Supplied policy content and working privacy preferences |

All recommended URLs are implemented. `ModulePage.jsx` remains the unknown-route fallback. The legacy `/quantum` URL redirects to `/research-technology`, preserving query strings and existing section anchors.

## Folder structure

The source follows `../docuemnts/folder_architecture`. Only implemented pages are routed; reserved components and asset folders do not create additional pages.

```text
public/                  Assets served by URL: fonts, images, logos, videos, models
src/
  assets/                Reserved for assets imported through the build
  components/
    layout/              Shared navigation, footer, mobile menu, route transitions
    hero/                Hero copy and visuals
    sections/            Homepage sections, including CompanyFilm
    cards/               Reusable cards and stage panels
    ui/                  Buttons, demos, cursor, text and visual components
    forms/               ContactForm
  animations/
    gsap/                Hero, reveal and scroll choreography
    framer/              Motion presets
  three/
    scenes/              WebGL scene lifecycles
    objects/             Reusable geometry helpers
    shaders/             Shader code
  hooks/                 Shared lifecycle, viewport, scroll and animation hooks
  data/                  Company content, navigation and public contact address
  pages/                 Route composition and lazy page loaders
  App.jsx                Route state, shared layout and motion preferences
  main.jsx               Entry point
  index.css              Base styles and shared homepage components
  mobile.css             Shared phone/tablet refinements
  *.css                  Scoped page and feature styles
```

Keep reusable UI in `components/ui`, offering components in `components/offerings`, content in `data`, and WebGL implementation in `three`. Compose these in sections and pages. Page styles (`ai.css`, `quantum.css`, `contact.css`) remain route-specific. Feature styles such as `company-film.css` are imported by their component; preserve stylesheet order when moving them. `mobile.css` uses scoped overrides to coexist with lazy-loaded page styles.

`VisionMission`, `Impact`, `CTA`, and other earlier section implementations remain available as unused components. The current homepage renders `CompanyFilm` in the Vision and Mission position. The former What's next section and AI tools strip are removed. Each page has one closing partnership action; the shared navbar also provides Partner with us. Navigation groups related routes under Discover, Offerings and Collaborate, alongside Home and Contact. Desktop disclosures support keyboard focus, Escape and outside dismissal; phone navigation uses a scrollable, themed native dialog. Do not restore an old section by editing its unused component; check `pages/Home.jsx` first.

Generated `dist/`, dependencies, package cache and environment files are ignored by Git. Local QA scripts, reference captures and video-generation work are outside this application in `../tmp` and `../output`; they are not deployment inputs.

## Contact

All routes share `components/layout/Footer.jsx` and `footer.css`. The footer follows each page's light or dark palette and includes Explore, Offerings, Connect and Legal links, plus the interactive wordmark. Links use the canonical URL structure. Privacy and Terms use the supplied `NavQriti_Website_Privacy_Terms_Cookie_Preferences.docx` clauses, excluding editorial publication instructions. The document?s effective and revision dates are preserved. Current website processing is explained separately from conditional programme/platform practices. Cookie Preferences stores the consent choice locally; optional functional consent enables remembered motion settings. Rejecting optional storage removes the saved motion preference. No analytics, advertising or third-party embeds are enabled; those categories cannot be switched on. Update the inventory and consent enforcement before adding such integrations.

The official public email is **info@nyeras.com**, defined once in `src/data/contact.js`. The Contact page, shared footer, legal pages and enquiry form use this value. Submitting a valid enquiry prepares a `mailto:` draft in the visitor's email application; the visitor sends it. There is no message-submission backend. Do not put secrets in frontend configuration.

## Motion and mobile behavior

- Phones use native momentum scrolling; Lenis handles desktop wheel scrolling.
- All pages share the main navigation, with a native dialog menu at smaller widths.
- AI and Research & Technology cards use `components/ui/ScrollReveal.jsx`: scroll-linked entry/exit fades and subtle depth, reversible in both directions. Focused controls remain readable without changing their position; reduced motion renders content fully visible.
- Other section groups use `data-reveal` and the shared `animations/gsap/scroll.js` lifecycle in `App.jsx`. Opacity follows scroll position in both directions without overriding typewriter, WebGL, video or parallax transforms. Lazy content is observed automatically; route changes and motion controls clean up the effect. Footer links and focused controls stay readable.
- The homepage company film expands with scroll and reverses on return. It loops at 2× while visible, with one pause/play control. Its surrounding section is white.
- Cursor trails are enabled for mouse pointers on AI, Research & Technology and Partners. They are hidden over enquiry fields and absent on the homepage.
- Motion controls and system reduced-motion preferences disable animated choreography. Explicit media playback remains available.
- WebGL visuals include loading/failure fallbacks. Important copy and navigation remain HTML.
- Dialogs track the visual viewport, and form inputs use 16px text to avoid focus zoom on phones. Menus and forms scroll independently while the document is locked.
- The AI capabilities section uses `components/ui/AICapabilityRibbon.jsx` and the lazy-loaded `three/scenes/CapabilityRibbonScene.jsx`: a borderless, full-width curved ribbon adapted from the supplied October 21 recording. Original SVG illustrations in `public/images/ai/capabilities/` depict content generation, data analysis, agent workflows, source-based research and prototyping. A shared animation clock moves the ribbon continuously (one panel per five seconds) and keeps the central capability description in sync. Controls, keyboard tabs and horizontal swipes allow manual selection. Keyboard focus, pause, hidden tabs and reduced motion suspend automatic cycling; mouse interaction does not leave autoplay permanently paused. The image fallback retains navigation if WebGL is unavailable.
- The Quantum field remains an illustrative visualization, not a scientific quantum simulator.

## Source references

Company material comes from the provided profiles in `../docuemnts`. Component source links and adaptation notes are also retained in the corresponding implementation files:

- AI/Quantum design reference: https://final-neptune-351336-18ed4de04.framer.app/
- Cursor trail: https://framer.com/m/CursorDotTrail-ZDqFAE.js@iLyzK205nNCuHNDP5Nsc
- Quantum liquid background: https://framer.com/m/AnimatedLiquidBackground-Prod-vIhm.js@ghH1aHLmGZ0iE7qXDFVk
- Particle text: https://framer.com/m/ParticleText-2NZQ.js@otOSwmqP2acS2BjTve4l
- Liquid image: https://framer.com/m/LiquidImage-DMcO.js@leTg7a7qKyDtXCpjPzIv
- Earlier image accordion: https://framer.com/m/image-animation-HJJB.js@ga1htqyg5UFN9eq91lZh
- Earlier purpose carousel: https://framer.com/m/VideoCarousel-3ACghD.js@gN3OxtTWepzM2Kd4SUcE

## Mobile verification

The October 17, 2026 browser-emulation audit covered all four routes at 320×740, 390×844, 768×1024 and 844×390: 80 section checks, with no horizontal overflow or page errors. Touch interaction checks also covered reduced motion at 390×844, video play/pause and 2× looping configuration, AI tabs, Quantum mode/phase controls, menu navigation, same-page links, browser Back, and form entry with a shortened viewport.

Check every route directly and through the mobile menu. Verify portrait and landscape layouts, reverse scrolling, touch targets, AI demo tabs, Quantum controls, video playback, form focus and menu dismissal. Also test reduced motion and browser Back. Browser emulation does not replace final testing on physical iOS and Android devices.

### Research interactions

`ResearchDomainTicker.jsx` adapts the supplied [Interactive Ticker Link](https://framer.com/m/Interactive-Ticker-Link-ubh5vO.js@dM79fXWlm21PH8ZpFJ25) interaction in local React/Framer Motion, without the hosted Framer runtime. Compact image/title pairs loop with masked edges. Hovering does not change their appearance or interrupt movement. Four keyboard-accessible selectors also work on touch screens. Domain summaries show three icon-led capabilities in plain language. The complete research focus list expands on demand. Headings and collaboration copy stay concise.

`ResearchProcess.jsx` shows one of the six research-to-impact stages at a time. Both components use `useVisibleCycle.js` to cycle only while visible, stopping during keyboard use, manual pause and reduced motion. Research principles use grouped native disclosure controls. All document themes remain available with shorter copy.


### Products, Services, Platforms and organisation pages

Content is mapped from `NavQriti_Products_Services_Platforms_Updated_Complete_Website_Content (1).docx` and the supplied sitemap. `data/offerings.js` retains all five products, six services, four platform directions, five AI capability areas, six audiences and the six-stage pathway. Access restrictions and planned platform status remain explicit. `data/organisation.js` holds institutional and partnership pathways; About values and name meaning are based on the corporate identity PDF. No prices, unverified provider partnerships or invented live-platform access are introduced.

The following supplied components were inspected and adapted into local React, CSS, Framer Motion and Three.js, keeping the existing stack and avoiding remote Framer runtime dependencies:

- [Programs](https://framer.com/m/Programs-fpaSe9.js@XeUSDe9VIrW0d2C0bOjk), by Nur Mohammad / Rayso Studio: icon tiles, gradient cards, hover lift/shimmer and numbered labels in `OfferingPrimitives.jsx`.
- [Layer Composition](https://framer.com/m/Layer-Composition-iqrzjr.js@3VNgGPsnY67xSZgBoJqp): viewport-opening isometric service layers, idle movement and selected labels in `LayerComposition.jsx`, usable by pointer, touch and keyboard.
- [Gradient Bars](https://framer.com/m/Gradient-bars-background-PBP7eD.js@1az5mj0YIKKWNeAX6WXF): retained as an optional component in violet `#7C3AED` and cyan `#06B6D4`. Repeated hero bars have been replaced by liquid backgrounds; Services retains its plain dark hero with floating layers.
- [Expanded Card](https://framer.com/m/Expanded-Card-Tf0T.js@eQAyLIpgdsn5jzRZJ7tW): Institutional Solutions uses a local adaptation of the expanding flex-card layout. One institution opens at a time; desktop hover, keyboard and touch selection reveal a short explanation and feature chips. Cards stack on phones, with reduced-motion support.
- [Scroll Reveal Text](https://framer.com/m/ScrollRevealText-vXBxyx.js@ymLCSaN7wX7cJKeayNed), by AliThemes: locally adapted Soft Words reveals across page headings and introductory/card copy. Staggered opacity, rise and blur follow scroll in both directions. Existing particle/typewriter visuals, navigation, forms and policy body text remain usable without added character animation. Effects respect motion preferences and only update near the viewport.
- [Text Hover Effects](https://framer.com/m/TextHoverEffects-cAKHrO.js@GUxzRvJK2MkSks13cqbK), by AliThemes: neighbor-aware spring/color ripple on Institutional Solutions and Partnerships headings, with readable static text on touch devices.
- [Animated Liquid Background](https://framer.com/m/AnimatedLiquidBackground-Prod-vIhm.js@ghH1aHLmGZ0iE7qXDFVk): local Three.js adapter of the supplied warp shader. Products uses Prism, Platforms Pulse, About Mist, Institutional Solutions Plasma, and Partnerships the reference purple-on-black Plasma; detail pages use related variants. Shared variants use custom violet/cyan colors; Partnerships uses Plasma’s original purple/black palette as requested. Lava is excluded. Lazy loading, capped pixel ratio/frame rate, visibility gating, disposal and static WebGL fallbacks keep these decorative backgrounds independent of content loading.
- [Motion Cards](https://framer.com/m/Motion-Cards-PE9l4w.js@AOmbS60ymIw7YVOpuPiy): a compact expanding card stack with spring layout and accessible disclosure buttons.
- [Wormhole](https://framer.com/m/Wormhole-CB0HWP.js@wsZdOlOjKpVyxdciNNsH): scroll-driven travel through a curved Three.js grid tunnel in `OfferingWormholeScene.jsx`. The runway is 150svh on desktop / 140svh on phones, instead of the reference?s 400vh. Short landscape screens use an unpinned section. The scene pauses offscreen and releases GPU resources; reduced motion shows a static, readable pathway.

Legal text lives in `data/legalContent.js`; storage enforcement in `data/privacyPreferences.js`. General, research, demonstration and institutional enquiries use the existing email-draft flow. Collaboration proposal links preselect the institutional enquiry path without claiming a backend submission.
