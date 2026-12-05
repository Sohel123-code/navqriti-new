import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

async function trackScenes(page) {
  const sceneRequests = [];
  page.on("request", request => {
    if (/\/assets\/(?:three-|\w+Scene-|QuantumField-|LiquidImage-|LiquidBackground-|QuantumLiquidHero-)|unicornStudio|\/models\/ai\//i.test(request.url())) {
      sceneRequests.push(request.url());
    }
  });
  await page.addInitScript(() => {
    window.gpuRequests = 0;
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      if (type.includes("webgl")) window.gpuRequests++;
      return original.call(this, type, ...args);
    };
  });
  return async () => {
    expect(sceneRequests).toEqual([]);
    expect(await page.evaluate(() => window.gpuRequests)).toBe(0);
    await expect(page.locator("canvas")).toHaveCount(0);
  };
}

test("Phone frontiers display a different diagram for each subject", async ({ page }, info) => {
  const verifyScenes = await trackScenes(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Pause frontier animation" }).click();
  const art = page.locator(".frontier-illustration");
  for (const [label, subject] of [["Intelligence", "network"], ["Quantum", "orbital"], ["Intelligent systems", "grid"]]) {
    await page.getByRole("button", { name: `Show ${label}`, exact: true }).click();
    await expect(art).toHaveAttribute("data-subject", subject);
    await expect(art).toBeVisible();
    expect(await art.evaluate(svg => svg.getBBox().height)).toBeGreaterThan(80);
  }
  await page.locator(".frontier-visual").screenshot({ path: info.outputPath("phone-frontier.png") });
  await verifyScenes();
});

test("Research has a visible hero and a responsive field on phone and landscape tablet", async ({ page }, info) => {
  const verifyScenes = await trackScenes(page);
  await page.goto("/research-technology");
  const hero = page.locator(".research-hero-orbits");
  await expect(hero).toBeVisible();
  await page.locator(".quantum-hero").screenshot({ path: info.outputPath("phone-research.png") });
  const waves = page.locator(".quantum-field-fallback path");
  expect(await waves.last().evaluate(path => path.getBBox().height)).toBeGreaterThan(100);
  await page.getByRole("slider", { name: "Field phase" }).fill("180");
  expect(await waves.last().evaluate(path => path.getBBox().height)).toBeLessThan(1);
  expect(await waves.first().evaluate(path => path.getBBox().height)).toBeGreaterThan(50);
  await page.getByRole("button", { name: "Orbital cloud" }).click();
  await expect(page.locator(".quantum-field-fallback ellipse")).toHaveCount(6);
  await page.setViewportSize({ width: 1024, height: 768 });
  await hero.scrollIntoViewIfNeeded();
  await expect(hero).toBeVisible();
  await verifyScenes();
});

test("Mobile AI displays the selected illustration and still cycles, pauses and steps", async ({ page }) => {
  const verifyScenes = await trackScenes(page);
  await page.goto("/artificial-intelligence");
  const art = page.locator(".capability-still");
  await art.scrollIntoViewIfNeeded();
  await expect(art).toHaveAttribute("src", /applied\.svg/, { timeout: 10000 });
  await page.getByRole("button", { name: "Pause capability carousel" }).click();
  await page.getByRole("button", { name: "Next AI capability" }).click();
  await expect(art).toHaveAttribute("src", /agents\.svg/);
  await expect.poll(() => art.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await verifyScenes();
});

test("A wide mobile device with a fine pointer also keeps static artwork", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 1280, height: 800 }, isMobile: false, hasTouch: false,
    userAgent: "Mozilla/5.0 (Linux; Android 14; Tablet) AppleWebKit/537.36 Chrome/132.0.0.0 Safari/537.36" });
  try {
    const page = await context.newPage();
    const verifyScenes = await trackScenes(page);
    await page.goto("/products");
    await expect(page.locator("html")).toHaveAttribute("data-mobile-device", "");
    expect(await page.evaluate(() => matchMedia("(pointer: fine)").matches)).toBe(true);
    await expect(page.locator(".off-liquid-background")).toBeVisible();
    await page.locator(".off-wormhole-stage").scrollIntoViewIfNeeded();
    await expect(page.locator(".off-wormhole-fallback i").first()).toBeVisible();
    await page.goto("/research-technology");
    await expect(page.locator(".research-hero-orbits")).toBeVisible();
    await verifyScenes();
  } finally {
    await context.close();
  }
});
