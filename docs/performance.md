# Performance and validation

## Portrait tablet and mobile footer, 6 December 2026

At 786 × 1024, the homepage hero measured 404 px high after switching to content sizing, down from 935 px. The first heading moved from 320 px to 69 px below the hero's top. A tablet with a 2× display requests one 800 px orbit image (28,624 bytes), down from the 1,122 px original (37,818 bytes). The preload and picture share the same candidate list. Below the hero, three React Suspense boundaries allow selective hydration while keeping the section content in the initial HTML.

Two cold Lighthouse runs on the local production preview scored 99 on the default mobile profile and 98–99 at 786 × 1024 with 2× density and mobile throttling. Phone blocking time was 10–30 ms and tablet blocking time was 23–110 ms. LCP was 1.99–2.03 s on phones and 2.15 s on the tablet, with zero layout shift in every run. Before the change, phone blocking measured 0–37 ms and tablet blocking measured 11–105 ms. These samples establish the artwork byte saving and layout improvement. They do not establish a consistent blocking-time reduction or reproduce the reported 880 ms. Raw reports are in `performance-results/portrait-before-*.json` and `portrait-after-*.json`.

## Mobile homepage follow-up

On 5 December 2026, the homepage orbit poster was the largest painted element in all six comparison runs. The production HTML now lists the blocking styles before the hydration modules and assigns lower fetch priority to those modules. They still execute as soon as available. The phone hero animates its controls while the poster stays visible through hydration. Mobile viewport changes update the dialog sizing variables only while a dialog has locked the page.

These are medians from three consecutive cold loads of each build with Lighthouse 13.6.0's mobile preset on `http://127.0.0.1:4193/`. Release settings, viewport, browser and machine were held constant. The supplied screenshot showed 94 on mobile. The local comparison started at 99.

| Metric | Before | After |
| --- | ---: | ---: |
| Performance score | 99 | 99 |
| First Contentful Paint | 0.917 s | 0.912 s |
| Largest Contentful Paint | 2.117 s | 1.978 s |
| Speed Index | 0.917 s | 0.912 s |
| Total Blocking Time | 7 ms | 7 ms |
| Cumulative Layout Shift | 0 | 0 |

The mobile preset emulates a 1.75× screen and selected the same 320 px image in both builds. The paint improvement in this comparison comes from the startup changes. Separate browser checks verified single image requests at 1×, 1.75×, 2× and 3×. The [loading strategy](#loading-strategy) lists the measured byte savings for the newly sized images. Raw reports are in `performance-results/mobile-startup-baseline-*.json` and `performance-results/mobile-startup-final-*.json`.

The final four-category check found that the name-story caption could pause mid-fade with insufficient contrast. Its entrance now uses the same vertical movement at full text opacity. After that fix, three mobile runs each scored 99 Performance and 100 Accessibility, Best Practices and SEO. Median LCP was 1.975 s and TBT was 8 ms (range 5–42 ms). The desktop check scored 100 across all four categories. All four runs recorded zero layout shift. These reports use the filenames `performance-results/home-verified-*.json`.

## Production audit on 5 December 2026

The cold-load baseline on localhost identified the responsive orbit poster as the homepage LCP on both profiles. On AI, the mobile LCP was the introductory paragraph and the desktop LCP was the orb poster. Mobile AI had to wait for JavaScript to render the paragraph. The baseline also fetched all three AI approach images below the fold. The first release sample transferred 227,935 bytes on mobile AI, down from 613,661, and 159,985 on mobile Home, down from 178,318. Both final mobile traces requested only the smaller Roboto subset.

The initial render-blocking resources were the shared stylesheet and the corresponding Home or AI stylesheet. Module scripts used deferred browser execution. The routes made no redirect and fetched resources from the local origin. Root document response times were 0–10 ms in the baseline audits. The production preview serves compressed text. Public-domain CDN behaviour, HTTP protocol and field timings require validation on the deployment. See [deployment checks](deployment.md).

Lighthouse 13.6.0 ran against the production preview in headless Chrome on Windows with default mobile simulation and the desktop preset. Each profile has one baseline and two consecutive release measurements. The release columns show the range of those two samples. All runs recorded zero layout shift.

| Page and profile | Score, before → release | FCP, seconds | LCP, seconds | Speed Index, seconds | Total blocking, ms |
| --- | --- | --- | --- | --- | --- |
| Home, mobile | 98 → 99 | 0.92 → 0.91–0.95 | 2.10 → 2.09–2.11 | 0.92 → 0.91–0.97 | 141 → 8–22 |
| AI, mobile | 96 → 100 | 0.92 → 0.91–0.92 | 2.80 → 0.91–0.92 | 1.88 → 0.93–1.00 | 59 → 16–18 |
| Home, desktop | 98 → 99–100 | 0.26 → 0.26–0.42 | 0.51 → 0.53–0.60 | 0.65 → 0.59–0.62 | 124 → 64–72 |
| AI, desktop | 91 → 96 | 0.26 → 0.25 | 1.68 → 1.44–1.46 | 0.94 → 0.65–0.66 | 138 → 45–51 |

The largest paint improvement was the AI introduction on mobile. Homepage mobile LCP stayed near 2.1 seconds and desktop homepage LCP was slightly slower in both release runs. Blocking decreased on both pages in both profiles. Raw local reports are in `performance-results/dec5-before-*.json`, `dec5-release1-*.json` and `dec5-release2-*.json`. Older dated measurements below describe previous builds.

To repeat this comparison, build once and start the local production preview. In Chrome DevTools, choose Lighthouse, Navigation, Performance and Mobile. Repeat with Desktop. The equivalent commands below use the same Lighthouse release and simulated throttling. Run each profile separately, without another audit or test suite using Chrome. Change the URL to `/artificial-intelligence` for AI.

```sh
npm run build
npm run preview -- --port 4193 --strictPort
# In a second terminal
npx --yes lighthouse@13.6.0 http://127.0.0.1:4193/ --only-categories=performance --chrome-flags="--headless"
npx --yes lighthouse@13.6.0 http://127.0.0.1:4193/ --preset=desktop --only-categories=performance --chrome-flags="--headless"
```

## Loading strategy

The build writes the header, page content and footer of all 16 routes into static HTML. A direct visit can paint the actual heading, copy and artwork while JavaScript downloads. React attaches controls to those same elements. The development server renders the corresponding entry on request. Each entry hints only its own static assets. `pageLoaders.js` shares module promises with navigation preloading. The enquiry form loads when opened. Eligible desktops load Lenis separately and phones use native scrolling.

Home and AI use responsive WebP posters. The initial HTML and the React picture request the same image. For Home, `src/data/homePoster.js` defines the candidates and the 168 CSS pixel display size used up to 650 px viewport width. Update this module if the artwork's displayed size changes. The phone widths are 168 px (6,098 B), 320 px (14,370 B), 336 px (15,392 B) and 573 px (25,396 B). A 1× phone saves 8,272 bytes and a 2× phone saves 10,004 bytes compared with the previous candidates. Performance tests check one request per density. Regenerate the WebPs from the original transparent PNGs with `node scripts/optimize-hero-images.mjs`.

The default self-hosted Roboto download is 25,940 bytes, down from 43,136. Its variable weight axis and outlines come from the original file. Extended Latin characters can load the full font through a complementary Unicode range. Both faces use `font-display: swap`. See [typography and font reproduction](design-system.md).

Decorative GPU work is gated before the scene module import by `useSceneReady` and `useEnhancedVisuals`: viewport proximity, delayed idle time, pointer/viewport capability, motion preference and device quality. `utils/deviceProfile.js` supplies renderer budgets and handles unavailable WebGL or Save-Data. The shared Three.js bundle is approximately 508 KB uncompressed / 128 KB gzip and remains an optional, deferred desktop cost; Vite's 500 KB chunk warning is expected. Do not import scene files into the route's static imports.

Scenes use the device budget to reduce geometry and pixel ratio on weaker devices. Rendering and CSS animation are suspended offscreen or in hidden tabs through scene lifecycles, `utils/renderLoop.js`, `useOffscreenPause` and `performance.css`. These are progressive enhancements: posters, vector alternatives, readable copy, links and controls remain usable without them.

Capability detection no longer creates a throwaway WebGL context before React renders. `ensureWebGL()` probes once, in the eligible scene's delayed idle callback. Phones, reduced-motion visits and other ineligible sessions never perform that probe. A failed desktop probe updates the shared budget to `none`; the scene-ready hook completes its attempt so callers switch to usable fallback content instead of waiting indefinitely.

`useMediaQuery` shares one MediaQueryList/listener per query, with stable subscriptions and cleanup when its last subscriber leaves. Touch-only visits render hover headings as ordinary text and omit decorative pointer tracking. Desktop hover feedback remains available, including when device capabilities change.

The homepage slideshow assigns image sources within 400 px of the section. Its three 240 px WebPs together occupy 5,368 bytes. The 640 px set occupies 16,934 bytes, and the original 1,200 px set occupies 61,244 bytes. The browser chooses one size per slide based on the artwork column and screen density. A single two-second interval runs while the section is visible and playback is enabled. The interval stops when the document is hidden.

On a direct visit all homepage sections are already in the HTML. On client-side mobile navigation to Home the hero mounts first and the remaining sections follow in a lower-priority update. The direct-load path skips that viewport subscription. Desktop pointer detection updates the homepage scroll effect independently of the page content. Hash navigation handles sections arriving after a route change. On the AI page the three approach images load within 240 px of their reserved frames, keeping about 371 KB off the initial mobile request path.

### Homepage slideshow verification

Local production preview, three cold Lighthouse runs per device profile, December 6, 2026. Values below are medians. Final desktop blocking time ranged from 20.5 to 138 ms across the three runs.

| Profile | Performance before → after | Total blocking time before → after | Final LCP |
| --- | --- | --- | --- |
| Mobile | 99 → 99 | 2 → 0 ms | 1.98 s |
| Desktop | 100 → 100 | 22.5 → 36.5 ms | 0.51 s |

## Mobile artwork

Phones and tablets identified as mobile devices always use the lightweight graphics, including in landscape with a mouse or trackpad. Other devices need a viewport wider than 900 CSS pixels, a fine primary pointer, hover, enabled motion and a suitable device budget to qualify for a live scene. The decision happens before importing Three.js, probing WebGL or requesting a vendor model.

| Location | Mobile rendering and controls |
| --- | --- |
| Home hero and name story | Responsive orbit poster and typeset wordmark. The phase and name controls still work. |
| Home technology frontiers | Three inline vector diagrams depict an AI network, quantum orbits and a robotic arm. The selected topic determines the drawing. |
| AI | A responsive orb poster, one capability illustration per slide and a still closing image. Swipe, tabs, arrows and pause remain available. The visible capability advances every five seconds without a continuous frame loop. |
| Research & Technology | An orbital illustration fills the hero. The lab draws two input waves and their sum, or an orbital diagram. The phase slider works in both modes, including when the two waves cancel. |
| Offerings and footer | CSS gradients, layer diagrams and concentric rings carry the visual treatment. The footer displays a text signature. |

The diagrams share their sections' existing layout and are decorative for assistive technology. Headings, captions, buttons and sliders carry the accessible names and content.

On 5 December, a Chrome run using Playwright's Pixel 7 profile opened all 16 production routes and scrolled to each footer. It recorded zero Three.js or vendor scene requests, zero WebGL context attempts, zero rendered canvases and no horizontal overflow beyond the one-pixel test tolerance. Separate interaction tests covered topic changes, carousel playback, the phase slider and a landscape tablet with an external pointer. Physical Safari and Android devices were outside this lab run.

## Text visibility and main-thread work

The shared stylesheet fell from 102,363 to 89,420 uncompressed bytes after moving the retired stage-panel and video-carousel styles to their owners. Closed desktop dropdowns and the unopened mobile drawer create fewer elements during hydration. Scroll observers process changed subtrees, and the navbar uses the resize observer's measured border-box height. Desktop scene loops suspend frame scheduling offscreen. The homepage network sculpture batches its 30 cubes in one instanced draw.

The old combination of repeated typewriter, per-word scroll/resize listeners and parent/child opacity animations was replaced with the single observer in `animations/reveal.js`. Entrance motion never retains a hidden state. Body text no longer requires hundreds of individually animated spans. Important text is semantic HTML, not a canvas rendering.

The research explorer also no longer duplicates oversized text in a scrolling marquee. Four stable tabs share one small detail panel. Its short transition starts at 85% opacity, so changing domains never leaves a black panel while the browser is busy. Auto-cycle suspends during keyboard interaction, an expanded disclosure, offscreen visibility or a hidden tab.

## Reproducible checks

```sh
npm run lint
npm run build
npm run test:ui
npm run test:performance -- 3
```

Browser tests start the production preview on port 4191 and use installed Chrome. Performance measurements use port 4192. Run the latter **after** other browser tests finish, because concurrent browser instances distort timing.

`tests/launch.spec.js` checks all 16 canonical routes at 320, 390, 768 and 1440 px, heading visibility/font, horizontal overflow, clipped copy, missing resources and browser errors. It also checks navigation, refresh/history, reduced motion, selection contrast, form typing/close and slideshow controls. `tests/research-domains.spec.js` checks all domain choices, focus disclosures, keyboard movement and font-size limits at the same widths, plus absence of the removed campaign on every route.

Generated screenshots, traces and `performance.json` are written to `test-results/` and ignored by Git. Visual review is still necessary for spacing, contrast and intentional cropping. Chrome emulation does not certify physical Safari/Android browser behaviour.

### Mobile startup follow-up — 3 December 2026

Final production-homepage measurements use Lighthouse 13.6.0's default mobile simulation on `http://127.0.0.1:4193/`, with builds and UI tests finished before auditing. The baseline is the single pre-change `mobile-round2-before.json` sample from 2 December. Final evidence is three consecutive `mobile-final-dec3-1.json`, `mobile-final-dec3-2.json` and `mobile-final-dec3-3.json` runs in `performance-results/`.

| Metric | Before this mobile pass | Final median (three runs) |
| --- | ---: | ---: |
| Performance | 97 | 98 (range 98–99) |
| First Contentful Paint | 0.915 s | 0.913 s |
| Largest Contentful Paint | 2.588 s | 2.295 s (range 2.159–2.296) |
| Total Blocking Time | 20.5 ms | 8.5 ms (range 8–28) |
| Speed Index | 1.056 s | 0.934 s |
| Cumulative Layout Shift | 0 | 0 |
| Initial transferred resources | 247,521 B | 174,909 B (29.3% less) |

All three final runs scored 100 for Accessibility, Best Practices and SEO. The user's separate screenshot recorded FCP 1.9 s, LCP 2.8 s and TBT 40 ms; its machine/cache conditions differ, so it is not the baseline for the table. FCP in our controlled samples is essentially unchanged. Timings, particularly small blocking-time values, vary with machine load; these are local lab results, not deployed/mobile field guarantees.

This pass defers the WebGL capability probe until a desktop scene actually qualifies, shares media-query listeners, removes touch-only hover markup/pointer tracking, renders the mobile hero before lower sections, adds a smaller responsive hero candidate while retaining high-density artwork, and holds slideshow image requests until near the section. Tests verify mobile navigation/layout, no phone GPU probes, one selected poster request, slideshow loading on approach and usable desktop fallback cycling without WebGL.

Validation: production build and ESLint passed; **84 browser tests passed (2.7 minutes)**. Phone homepage artwork/layout was visually reviewed. Exploratory `mobile-round2-after-*`/`mobile-round2-final-*` reports predate the final render scheduling change and are not the final evidence above.

### Lighthouse audit — 2 December 2026

Tested the production homepage at `http://127.0.0.1:4193/` with Lighthouse 13.6.0's default mobile simulation. The user's screenshot (54 performance, 10.4 s FCP, 21.8 s LCP) did not reproduce in this production preview; its exact URL/mode was not supplied. Do not treat development-server scores as deployment scores.

| Metric | Production baseline (one run) | Optimized (median of three runs) |
| --- | ---: | ---: |
| Performance | 92 | 97 (all three runs) |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 92 | 100 |
| First Contentful Paint | 0.916 s | 0.913 s |
| Largest Contentful Paint | 3.249 s | 2.568 s |
| Total Blocking Time | 95 ms | 8.5 ms (range 4.5–10.5) |
| Speed Index | 0.993 s | 1.104 s |
| Cumulative Layout Shift | 0 | 0 |

LCP and blocking improved; FCP was essentially unchanged and Speed Index was slightly higher. These are local lab results, not field measurements or guaranteed deployed scores. The baseline has one sample, so small timing differences should not be over-interpreted.

Changes measured: route dependency and hero-image preloads; native headline-hover transitions instead of importing the animation engine on Home; removal of duplicate reveal ownership on the hero visual; lazy loading for every below-fold slideshow image; WebP poster compression; valid `robots.txt`; and accessible slideshow names including their visible numbers. Existing layout, animation controls and desktop 3D enhancements remain.

| Poster | Original PNG | WebP |
| --- | ---: | ---: |
| Home desktop | 186,853 B | 37,818 B |
| Home mobile | 104,417 B | 25,396 B |
| AI desktop | 209,534 B | 17,206 B |
| AI mobile | 71,087 B | 7,144 B |

Raw audit files live in ignored `performance-results/`, separately from UI output that Playwright clears. To reproduce, build, start `npm run preview -- --port 4193 --strictPort`, create that output directory, then run while other browser tests are stopped:

```sh
npx --yes lighthouse@13.6.0 http://127.0.0.1:4193/ --output=json --output-path=./performance-results/lighthouse-current.json --chrome-flags="--headless" --quiet
```

Remaining opportunities include reducing legacy CSS, further right-sizing responsive images, and validating hosting compression/cache behaviour. Do not remove working effects or reduce text visibility merely to improve a synthetic score. The optional Three.js build-size warning remains expected.

On 1 December 2026, the production build and ESLint passed, and **72 browser checks passed**: 64 route/viewport cases, three shared interaction cases, four research-card viewport cases and one all-route campaign-removal case. Phone and desktop research screenshots were inspected. The small research title initially inherited the larger shared heading rule; its scoped rule was corrected and the final checks verified a maximum of 36 px.

## Measurement interpretation

The performance script uses a fresh browser context per sample, a 390 × 844 touch viewport, 4× CPU slowdown and local production preview without network throttling. It records FCP, LCP, layout shift, decoded JavaScript/font response bytes and canvas count. Its **blocking proxy** sums the part of each long task above 50 ms during a fixed post-navigation observation window. This is a diagnostic, **not Lighthouse Total Blocking Time**, which has different measurement boundaries.

The original baseline was one local sample per route. Therefore before/after timing is directional evidence, not a statistically controlled speed guarantee. Resource-size reductions are more stable than local timing. Hosting latency, compression, bandwidth, cache state and physical GPU characteristics must be checked after deployment.

| Original mobile baseline | Home | AI | Institutional Solutions |
| --- | ---: | ---: | ---: |
| Decoded JavaScript | 1,043,634 B | 1,889,625 B | 1,055,286 B |
| Font downloads | 139,720 B | 139,720 B | 139,720 B |
| Canvas elements after load | 3 | 2 | 2 |
| FCP | 1,288 ms | 4,068 ms | 2,880 ms |
| LCP | 1,288 ms | 4,200 ms | 2,912 ms |
| Blocking proxy | 1,468 ms | 3,898 ms | 1,999 ms |

Historical local sample on 1 December 2026, using `npm run test:performance -- 1`. These numbers predate the dark-homepage and headline-hover updates; rerun the script for current measurements:

| Updated mobile sample | Home | AI | Institutional Solutions |
| --- | ---: | ---: | ---: |
| Decoded JavaScript | 276,814 B | 283,834 B | 411,946 B |
| Reduction from baseline | 73% | 85% | 61% |
| Font downloads | 43,136 B | 43,136 B | 43,136 B |
| Canvas elements after load | 0 | 0 | 0 |
| FCP | 1,804 ms | 896 ms | 1,012 ms |
| LCP | 2,404 ms | 1,712 ms | 2,660 ms |
| Blocking proxy | 1,210 ms | 309 ms | 425 ms |
| Observed layout shift | 0 | 0 | 0 |

JavaScript and font payloads fell substantially, and the measured blocking proxy decreased on all three routes. The homepage's FCP/LCP was slower in this final sample than the original single-sample baseline, despite its smaller payload; do not claim that every timing improved. Repeat quiet runs and validate on the deployed host before setting a production performance target. The recorded command, raw sample and limitations make that follow-up reproducible.

Do not equate removal of decorative canvases with removal of user functionality. The mobile research field has a vector counterpart whose phase and mode controls still work; capability choices and focus disclosures remain fully accessible.

## Deployment validation still required

### Products route audit — 3 December 2026

Two fresh Lighthouse 13.6.0 runs were taken against the local production preview at `/products`. Mobile used Lighthouse's default mobile simulation; desktop used `--preset=desktop`. Performance varied between 98 and 99 on mobile and 99 and 100 on desktop. Across the paired samples, mobile FCP was 1.07–1.09 s, LCP 2.10–2.19 s, TBT 90–120 ms, Speed Index 1.43–1.46 s and CLS 0. Desktop FCP was 0.26–0.28 s, LCP 0.60–0.68 s, TBT 0–2 ms, Speed Index 0.91–0.97 s and CLS 0. Accessibility, Best Practices and SEO scored 100 on both runs. These results do not establish a guaranteed 100 score; Lighthouse lab timings vary.

This pass fixed the Vite preview route middleware so `/products` serves its generated Products HTML and preload hints instead of the Home shell. It moved the accordion/card motion code out of the shared initial module and replaced the Products journey's Framer Motion scroll subscription with a visible-section, requestAnimationFrame-throttled native scroll handler. The first repeat mobile run after those changes scored 98 (LCP 2.10 s, TBT 120 ms); the second scored 98 (LCP 2.19 s, TBT 90 ms). Desktop scored 99 then 100 (TBT 0 then 2 ms). The remaining mobile delay is primarily first-paint/CSS and main-thread work; removing all measured time is not a realistic browser target. Raw JSON is in ignored `performance-results/products-*.json` files.

### Development-server Lighthouse note — 3 December 2026

The supplied 10.5 s FCP / 20.7 s LCP screenshot corresponds to a Vite development URL (`127.0.0.1:5173`). A fresh audit against Vite development mode at port 5174 identified the same hero poster as LCP and measured FCP 0.61 s, LCP 21.01 s, Speed Index 5.42 s, TBT 177 ms, CLS 0, with a 68 performance score. In contrast, the production-preview audit of the same homepage measured FCP 0.92 s, LCP 2.30 s, Speed Index 0.95 s, TBT 8 ms and CLS 0 (98 performance). Vite development mode transforms modules and injects HMR; its LCP is not representative of the built site. `optimizeDeps.include` now prebundles the common development dependencies, but the dev audit still has the long LCP. Use a production build and preview for PageSpeed checks; do not claim the development result is fixed. These commands reproduce the production path:

```sh
npm run build
npm run preview -- --port 4193 --strictPort
npx --yes lighthouse@13.6.0 http://127.0.0.1:4193/ --output=json --output-path=./performance-results/home-mobile.json --chrome-flags="--headless" --quiet
```

Use a deployed-domain Lighthouse or WebPageTest run with cold-cache mobile settings, plus actual phone testing. Confirm compression and caching from the deployment guide. No production-domain performance claim is made from localhost results, and no deployment or GitHub push is part of this cleanup.
