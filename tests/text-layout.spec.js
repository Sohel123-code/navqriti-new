import { test, expect } from "@playwright/test";
import { routes } from "../src/data/routes.js";

// Compare painted text ranges. Bounding boxes for a row's grid cells can
// overlap legitimately when the actual letters occupy separate columns.
function textCollisions() {
  const ink = element => {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const rectangles = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.textContent.trim() || node.parentElement.closest('[aria-hidden="true"]')) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      rectangles.push(...range.getClientRects());
    }
    return rectangles;
  };
  const failures = [];
  for (const heading of document.querySelectorAll("main :is(h1,h2,h3,h4)")) {
    const copy = heading.nextElementSibling;
    if (!copy?.matches("p") || !copy.checkVisibility() || !heading.checkVisibility()) continue;
    const lines = ink(copy);
    const overlapped = ink(heading).some(title => lines.some(line =>
      Math.min(title.right, line.right) - Math.max(title.left, line.left) > 2 &&
      Math.min(title.bottom, line.bottom) - Math.max(title.top, line.top) > 2));
    if (overlapped) failures.push(heading.textContent.trim());
  }
  return failures;
}

for (const width of [360, 600, 1024, 1280]) {
  test(`Heading text clears adjacent descriptions across routes at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const { path } of routes) {
      await page.goto(path);
      const hero = page.locator("main h1");
      await expect(hero).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      const headingSize = width < 768 ? Math.min(48, Math.max(36, width * 0.1))
        : Math.min(80, Math.max(44, width * 0.057));
      expect(await hero.evaluate(node => parseFloat(getComputedStyle(node).fontSize)), path).toBeCloseTo(headingSize, 1);
      expect(await page.evaluate(textCollisions), path).toEqual([]);
    }
  });
}
