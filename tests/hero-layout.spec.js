import { test, expect } from '@playwright/test';
import { routes } from '../src/data/routes.js';

test('Portrait tablet hero follows its content and requests one correctly sized poster', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 786, height: 1024 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const posters = [];
  page.on('request', request => {
    if (request.url().includes('/images/hero/navqriti-orbit')) posters.push(request.url());
  });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const hero = await page.locator('.hero').boundingBox();
  const heading = await page.locator('.hero h1').boundingBox();
  expect(heading.y - hero.y).toBeLessThan(140);
  expect(hero.height).toBeLessThan(550);
  await expect(page.getByRole('button', { name: '02 Create' })).toBeVisible();
  const picture = await page.locator('.hero-scene-poster').boundingBox();
  const controls = await page.locator('.visual-controls').boundingBox();
  expect(picture.y + picture.height).toBeLessThanOrEqual(controls.y);
  expect(posters).toHaveLength(1);
  expect(posters[0]).toContain('navqriti-orbit-800.webp');
  await page.close();
});

test('Small-phone footer keeps all four link groups within the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/');
  const footer = page.locator('.site-footer');
  await expect(footer.locator('nav')).toHaveCount(4);
  await expect(footer).not.toContainText('Connecting education, research and industry');
  for (const link of await footer.locator('nav a').all()) {
    const rect = await link.boundingBox();
    expect(rect.height).toBeGreaterThanOrEqual(44);
    expect(rect.x + rect.width).toBeLessThanOrEqual(320);
  }
});

test('Footer wordmark shares the closing bar without clipping or overlap', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('.site-footer');
  for (const width of [320, 390, 786, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await footer.scrollIntoViewIfNeeded();
    const layout = await footer.evaluate(element => {
      const signature = element.querySelector('.site-footer-signature');
      const mark = signature.getBoundingClientRect();
      const legal = element.querySelector('.site-footer-bottom > div:first-child').getBoundingClientRect();
      const bar = element.querySelector('.site-footer-bottom').getBoundingClientRect();
      const bounds = element.getBoundingClientRect();
      return {
        insideBar: mark.top >= bar.top - 1 && mark.bottom <= bar.bottom + 1,
        overlapsLegal: mark.left < legal.right && mark.right > legal.left && mark.top < legal.bottom && mark.bottom > legal.top,
        withinFooter: mark.left >= bounds.left && mark.right <= bounds.right && mark.bottom <= bounds.bottom,
        columns: getComputedStyle(element.querySelector('.site-footer-grid')).gridTemplateColumns.split(' ').length,
      };
    });
    expect(layout.insideBar).toBe(true);
    expect(layout.overlapsLegal).toBe(false);
    expect(layout.withinFooter).toBe(true);
    expect(layout.columns).toBe(width < 768 ? 2 : 4);
  }
});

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
