import { test, expect } from '@playwright/test';

for (const [width, columns] of [[390, 1], [768, 2], [1440, 3]]) {
  test(`AI topic carousels keep every card reachable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/artificial-intelligence');
    await expect(page.locator('.ai-workflow-card .ai-terminal')).toHaveCount(3);
    for (const carousel of await page.locator('.ai-topic-carousel').all()) {
      const track = carousel.locator('.ai-topic-track');
      const cards = track.locator('article');
      const prev = carousel.getByRole('button', { name: /^Previous/ });
      const next = carousel.getByRole('button', { name: /^Next/ });
      await expect(cards).toHaveCount(5);
      await expect(prev).toBeDisabled();
      for (let i = columns; i < 5; i++) await next.click();
      await expect(next).toBeDisabled();
      expect(await cards.last().evaluate(el => el.getBoundingClientRect().right <= el.parentElement.getBoundingClientRect().right + 1)).toBe(true);
      await track.focus();
      for (let i = columns; i < 5; i++) await track.press('ArrowLeft');
      await expect(prev).toBeDisabled();
    }
  });
}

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
