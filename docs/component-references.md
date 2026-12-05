# Historical component references

These supplied design references document provenance. Current mounted components and behaviour are described in architecture.md and design-system.md. Earlier video, marquee and word-reveal descriptions are historical.

## Source references

Company material comes from the provided profiles in `../docuemnts`. Component source links and adaptation notes are also retained in the corresponding implementation files:

- AI/Quantum design reference: https://final-neptune-351336-18ed4de04.framer.app/
- The retired [cursor trail component](https://framer.com/m/CursorDotTrail-ZDqFAE.js@iLyzK205nNCuHNDP5Nsc) was used on earlier detail pages.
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
