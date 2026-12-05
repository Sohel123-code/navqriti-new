import { test, expect } from '@playwright/test';
import { routes } from '../src/data/routes.js';

for (const viewport of [{ width: 1920, height: 1080 }, { width: 844, height: 390 }]) {
  test(`Opening screen fills ${viewport.width}x${viewport.height} without clipping`, async ({ browser }, testInfo) => {
    const page = await browser.newPage({ viewport, reducedMotion: 'reduce', hasTouch: viewport.width < 900 });
    for (const { path } of routes) {
      await page.goto(path);
      const hero = page.locator('main .hero, main .off-hero, main .ai-hero, main .quantum-hero, main .partnership-intro, main .legal-heading').first();
      await expect(hero).toBeVisible();
      const bounds = await hero.boundingBox();
      const navbar = await page.locator('.shared-navbar').boundingBox();
      expect(bounds.y, path).toBeCloseTo(navbar.height, 0);
      expect(bounds.y + bounds.height, path).toBeGreaterThanOrEqual(viewport.height - 1);
      const clipped = await hero.evaluate(element => {
        const heroBounds = element.getBoundingClientRect();
        return [...element.querySelectorAll('h1,p,button,a')].filter(item => {
          if (!item.checkVisibility() || item.closest('[aria-hidden="true"]')) return false;
          const rect = item.getBoundingClientRect();
          return rect.width > 0 && (rect.top < heroBounds.top - 1 || rect.bottom > heroBounds.bottom + 1 || rect.left < -1 || rect.right > innerWidth + 1);
        }).map(item => item.textContent);
      });
      expect(clipped, path).toEqual([]);
      if (path === '/about') await page.screenshot({ path: testInfo.outputPath('about-opening.png') });
    }
    // The measured navbar updates when the same page changes orientation/width.
    await page.goto('/about');
    await page.setViewportSize({ width: 390, height: 844 });
    await expect.poll(async () => {
      const header = await page.locator('.shared-navbar').boundingBox();
      const opening = await page.locator('.off-hero').boundingBox();
      return opening.y + opening.height >= 843 && Math.abs(opening.y - header.height) < 1;
    }).toBe(true);
    await page.close();
  });
}
