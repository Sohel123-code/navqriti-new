import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";
import { routes } from "../src/data/routes.js";

for (const { path } of routes) {
  test(`Visible HTML survives hydration and the mobile menu works on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    let releaseScripts;
    const canLoad = new Promise(resolve => { releaseScripts = resolve; });
    await page.route("**/assets/*.js", async route => {
      await canLoad;
      await route.continue();
    });
    try {
      await page.goto(path, { waitUntil: "commit" });
      await expect(page.locator("#root")).toHaveAttribute("data-page", path);
      await expect(page.locator("main h1")).toBeVisible();
      await page.evaluate(() => { window.firstHeading = document.querySelector("main h1"); });
    } finally {
      releaseScripts();
    }
    await page.waitForLoadState("load");
    await page.getByRole("button", { name: "Open navigation" }).click();
    await expect(page.locator("dialog[open]")).toBeVisible();
    expect(await page.evaluate(() => window.firstHeading === document.querySelector("main h1"))).toBe(true);
  });
}

test("Every static route preloads its page without preloading optional GPU scenes", async ({ request }) => {
  for (const route of routes) {
    const file = route.path === "/" ? "index.html" : `${route.path.slice(1)}/index.html`;
    const html = await readFile(new URL(`../dist/${file}`, import.meta.url), "utf8");
    expect(html, route.path).toContain(`data-page="${route.path}"`);
    expect(html, route.path).toMatch(/<h1[\s>]/);
    const hints = html.match(/<link rel="modulepreload"[^>]+>/g) || [];
    expect(hints.length, route.path).toBeGreaterThan(0);
    expect(hints.join(""), route.path).not.toMatch(/three-|HeroScene-|ParticleScene-|LiquidImage-/);
    if (route.path !== "/") expect(hints.join("")).not.toMatch(/\/Home-/);
  }
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toBe("User-agent: *\nAllow: /\n");
});

for (const [route, folder, name] of [["/", "hero", "navqriti-orbit"], ["/artificial-intelligence", "ai", "orb-poster"]]) {
  test(`Mobile poster loads once from its initial preload: ${route}`, async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await page.addInitScript(() => {
      window.gpuProbes = 0;
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(type, ...args) {
        if (/webgl/.test(type)) window.gpuProbes++;
        return getContext.call(this, type, ...args);
      };
    });
    const requests = [];
    page.on("request", request => requests.push(request.url()));
    await page.goto(route);
    const poster = page.locator(`img[src="/images/${folder}/${name}.webp"]`);
    await expect(poster).toBeVisible();
    await expect.poll(() => poster.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
    const posterRequests = requests.filter(url => url.includes(`/images/${folder}/${name}`));
    expect(posterRequests).toHaveLength(1);
    expect(posterRequests[0]).toMatch(new RegExp(`${name}-mobile${route === "/" ? "-1x" : ""}\\.webp$`));
    expect(requests.some(url => /\/assets\/three-/.test(url))).toBe(false);
    expect(await page.evaluate(() => window.gpuProbes)).toBe(0);
    if (route === "/") {
      await expect(page.locator('main > section')).toHaveCount(5);
      await expect(page.locator('.hero-line hover-letter')).toHaveCount(0);
      expect(requests.some(url => url.includes('/images/approach/'))).toBe(false);
      const slide = page.locator('.story-slide.is-active img');
      await slide.scrollIntoViewIfNeeded();
      await expect.poll(() => slide.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
      expect(await page.evaluate(() => window.gpuProbes)).toBe(0);
    } else {
      expect(requests.some(url => url.includes('/images/ai/barrier-'))).toBe(false);
      const art = page.locator('.ai-approach-art').first();
      await art.scrollIntoViewIfNeeded();
      await expect.poll(() => art.evaluate(node => Boolean(node.querySelector('img')?.naturalWidth))).toBe(true);
    }
    await page.close();
  });
}

for (const [density, suffix] of [[1.75, "-small"], [2, "-2x"], [3, ""]]) {
  test(`Phone at ${density}x downloads one appropriately sized hero poster`, async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: density });
    const requests = [];
    page.on("request", request => {
      if (request.url().includes("/images/hero/navqriti-orbit")) requests.push(request.url());
    });
    await page.goto('/');
    const image = page.locator('.hero-scene-poster img');
    await expect.poll(() => image.evaluate(node => node.currentSrc)).toContain(`navqriti-orbit-mobile${suffix}.webp`);
    expect(requests).toHaveLength(1);
    await page.close();
  });
}

test("A direct contact link keeps its enquiry, saved motion and extended Latin font", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("navqriti:privacy:v1", JSON.stringify({ functional: true }));
    localStorage.setItem("navqriti:motion:v1", "false");
  });
  await page.goto("/contact?enquiry=Institutional%20partnership");
  await expect(page.locator(".app")).toHaveClass(/motion-paused/);
  await expect(page.getByRole("button", { name: /prepare institutional partnership enquiry/i })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const fontFiles = () => page.evaluate(() => performance.getEntriesByType("resource")
    .filter(entry => entry.name.endsWith(".woff2")).map(entry => new URL(entry.name).pathname));
  expect(await fontFiles()).toEqual(["/fonts/roboto-ui-wght.woff2"]);
  await page.evaluate(() => document.fonts.load("400 16px Roboto", "Élodie"));
  expect(await fontFiles()).toContain("/fonts/roboto-latin-wght-normal.woff2");
  await page.goto("/cookie-preferences");
  await expect(page.getByRole("checkbox", { name: "Allow functional storage" })).toBeChecked();
});

test("Unavailable desktop WebGL keeps fallback artwork and name cycling usable", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      return /webgl/.test(type) ? null : getContext.call(this, type, ...args);
    };
  });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-webgl', 'none', { timeout: 10000 });
  await expect(page.locator('.hero-scene-poster')).toBeVisible();
  await page.locator('.identity-visual').scrollIntoViewIfNeeded();
  await expect(page.locator('.identity-fallback')).toHaveText('Nav', { timeout: 10000 });
  await expect(page.locator('canvas')).toHaveCount(0);
});
