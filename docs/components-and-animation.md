# Components, animation and state

## Shared shell

| Component | Inputs / responsibility |
| --- | --- |
| `Navbar` | `dark`, `mainId`, `showPartnerLink`; desktop navigation, skip link and mobile menu |
| `MobileMenu`, `NavDropdown` | Native mobile dialog and grouped desktop navigation |
| `Footer` | `motionEnabled`, `dark`; shared link columns and compact signature |
| `RouteTransition` | `motionEnabled`, `onNavigate`; intent preloading, history, cover and scroll restoration |
| `ContactForm` | `open`, `onClose`, `initialInterest`, `dark`. Native dialog and mail draft |
| `SceneBoundary` | Error boundary and optional fallback; isolates decorative rendering failures |

`App` owns route state, motion preference and contact state. Pages receive `motionEnabled` and, where needed, `toggleMotion`. `MotionPreferenceContext` lets shared effects read the same preference. Do not introduce a second independent animation switch.

`Navbar` measures its height on mount and resize, setting `--nav-height` on the app. `hero-layout.css` uses `calc(100svh - var(--nav-height))` for each opening section. Minimum sizing, rather than a fixed height, keeps long text and controls readable on short screens and at enlarged text sizes. Header observers disconnect when the route shell remounts.

## Homepage composition

Homepage slideshow arrows and pause controls invert their foreground and background together on hover or keyboard focus. The scoped rules in `home-theme.css` take precedence over grouped active-state colours; do not separate the foreground rule from its background or let the higher-specificity active selector force a white icon onto a white button. The slideshow's keyboard focus outline also uses the light foreground against the dark page.

`Home` renders `Hero`, `Technology`, `About`, `StorySlides` and `Industries`, in that order. The company introduction separates the technology showcase from the Discover/Create/Deploy slideshow. `About` includes `NameStory`. The shared footer sits outside the route. The homepage is dark; `home-theme.css` adapts legacy component colours without changing their layout. Hero discovery links lead to `#frontiers`; `#about` remains available for direct company-introduction links.

| Feature | Behaviour / owner |
| --- | --- |
| Hero copy | `HeroText`: two-line headline, short service sentence, explore link |
| Headline hover | `TextHoverEffects`: local letter lift/stretch with violet/cyan ripple; resets on leave |
| Hero sculpture | `HeroVisual` + `HeroScene`: Discover/Create/Deploy modes, pointer response and poster fallback |
| Background dots | `ParticleScene`: pointer-responsive grid, independent of text |
| Name story | `NameStory` + `NameScene`: NavQriti formation and four meaning states |
| Frontiers | `Technology` selects the topic, link and diagram together. `FrontierIllustration` draws the network, orbital or robotics subject. Eligible desktops can replace it with `FrontierScene`. |
| Slideshow | `StorySlides`: images, captions, controls, keyboard arrows and visible-only autoplay |
| Footer signature | Lazy `ParticleText` on supported desktop; static wordmark elsewhere |

## Detail-page components

- On AI, `AIParticleHero` uses a poster on mobile. `AICapabilityRibbon` displays the selected capability's illustration. It cycles while visible and supports swipe, arrows, tabs and pause. The desktop orb, curved ribbon and closing liquid effect load separately on eligible devices.
- On Research, the mobile hero displays an orbital drawing. `ResearchDomainTicker` presents four subject tabs. The phase and mode controls drive the two-dimensional wave or orbital diagram on phones and the particle field on eligible desktops.
- Offerings: `OfferingPrimitives` provides shared hero, section titles, icons, cards and related building blocks. `LayerComposition`, `DiscoveryWormhole`, `ExpandedCards` provide separate visual presentations.
- Institutions and Partnerships retain `TextHoverEffects` and supplied liquid presets. `liquidPresets.js` contains Prism, Plasma, Pulse, Vortex and Mist; Lava is excluded.
- `CookiePreferences` controls local optional functional storage; `Legal` renders the associated policy content.

## Motion timing and input

| Interaction | Current timing / source |
| --- | --- |
| Shared entrance | 420 ms; `animations/reveal.js` |
| Route cover | 160 ms in, 240 ms out; `RouteTransition.jsx` |
| Homepage sculpture modes | 3,000 ms; `HeroVisual.jsx` |
| Name meaning cycle | 4,000 ms after formation/fallback readiness; `NameStory.jsx` |
| Homepage frontiers | 2,000 ms; `Technology.jsx` |
| Homepage slideshow | Discover, Create and Deploy rotate every 2,000 ms while at least 35% of the section is visible in the active tab. Manual navigation pauses playback. The play button resumes it when motion is enabled. |
| Research domains | 6,000 ms; `ResearchDomainTicker.jsx` |

For other timings, edit the owning component or hook call rather than adding competing timers. The headline hover ripple uses pointer events and a 380 ms native transform transition with overshoot easing, plus a 180 ms colour transition; it does not load Framer Motion or run a permanent frame loop. Existing explicit pause controls and system reduced-motion settings must remain functional. Touch users access the same content through buttons and disclosures without needing hover.

Shared reveals start from a readable 65% opacity and a 12 px translation, then settle fully visible. Do not restore repeating typewriter erasure or leave body text at zero opacity. Nested reveal wrappers are avoided by `ScrollRevealText`. The earlier scroll-linked word-opacity controller is no longer active.

## Hooks and render lifecycle

| Module | Responsibility |
| --- | --- |
| `useMediaQuery` | Shared responsive/media subscriptions: one listener per query, released when unused |
| `useEnhancedVisuals` | Motion, viewport, pointer and device eligibility |
| `useSceneReady` | Near-viewport and idle-time scene mounting; deferred WebGL probe only for eligible scenes |
| `useAutoCycle`, `useVisibleCycle` | Visible-state cycling and pause controls |
| `useMousePosition` | Pointer coordinates relative to an element, reset on leave |
| `useLenis` | Optional desktop scrolling and dialog body locking |
| `useHashNavigation` | Anchor alignment |
| `useOffscreenPause` | Visibility attributes for CSS animation suspension |
| `deviceProfile` | Network/memory/CPU tiers and scene budgets; `ensureWebGL` lazily checks GPU support |
| `renderLoop` | Shared requestAnimationFrame scheduling |

Scene imports are gated before loading Three.js on ineligible devices. A low-tier scene uses smaller geometry, lower DPR and a capped frame budget. Phones, coarse pointers, unsupported WebGL and reduced-motion cases use static/vector fallbacks. Do not remove these fallbacks when editing the visual.

Every scene must release observers, timers, listeners, geometries, materials and textures when disposed. Pause work offscreen and in hidden documents. React Strict Mode exercises setup/cleanup twice during development; duplicate canvases usually indicate incomplete cleanup. The vendor AI orb is a deliberate bounded cache, paused/detached on route exit because asynchronous vendor model callbacks make immediate destruction unsafe.

## Extending interactions

Prefer native CSS hover/focus feedback for ordinary controls. Use `TextHoverEffects` for short headings and a single shared reveal for a card. Pair pointer-only decoration with visible keyboard focus, preserve click/touch targets and test leave/reset behaviour. Never put essential information behind a hover state or canvas. Keep the research choices stable; its old moving oversized marquee and distortion were intentionally removed.
