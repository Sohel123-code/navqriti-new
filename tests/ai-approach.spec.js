import { test, expect } from '@playwright/test';

for (const width of [320, 390, 768, 1440]) {
  test(`AI approach headings and descriptions do not overlap at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/artificial-intelligence');
    const cards = page.locator('.ai-challenges');
    await cards.scrollIntoViewIfNeeded();
    await expect(cards.locator('h3')).toHaveCount(3);
    await expect.poll(() => cards.evaluate(element => [...element.children].every(card => {
      const heading = card.querySelector('h3');
      const text = heading.querySelector('.text-reveal');
      const description = card.querySelector('p');
      const h = heading.getBoundingClientRect();
      const t = text.getBoundingClientRect();
      const p = description.getBoundingClientRect();
      return p.top >= h.bottom + 10 && t.bottom <= h.bottom + 1 &&
        t.right <= h.right + 1 && t.left >= 0 && p.right <= innerWidth + 1 &&
        parseFloat(getComputedStyle(heading).fontSize) <= 20;
    }))).toBe(true);
  });
}
