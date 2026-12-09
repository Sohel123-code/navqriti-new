import { expect, test } from '@playwright/test';

test('Card hover follows the device motion preference', async ({ page }) => {
  await page.setViewportSize({width: 1280, height: 720});
  for (const [route, selector] of [['/', '.frontier-frame'], ['/products', '.off-featured'], ['/services', '.off-service-card']]) {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(route);
    const card = page.locator(selector).first();
    const restingBorder = await card.evaluate(el => getComputedStyle(el).borderTopColor);
    await card.hover();
    await expect(card).toHaveCSS('translate', '0px -3px');
    await expect(card).toHaveCSS('border-top-color', restingBorder);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(card).toHaveCSS('translate', 'none');
  }
});

test('Expandable cards open on hover and close on leave', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/products');
  const program = page.locator('.off-program-card').first();
  await program.hover();
  await expect(program.locator('details')).toHaveAttribute('open', '');
  await page.mouse.move(1, 1);
  await expect(program.locator('details')).not.toHaveAttribute('open', '');

  await page.goto('/platforms');
  const motion = page.locator('.off-motion-card').nth(1);
  const restingBorder = await motion.evaluate(el => getComputedStyle(el).borderTopColor);
  await motion.hover();
  await expect(motion).toHaveAttribute('data-open', 'true');
  await expect(motion).toHaveCSS('border-top-color', restingBorder);
  await page.mouse.move(1, 1);
  await expect(motion).toHaveAttribute('data-open', 'false');
});

for (const width of [320, 768, 1280, 1920]) {
  test(`Card layout and controls at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 1280 ? 720 : 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const frame = page.locator('.frontier-frame');
    await frame.scrollIntoViewIfNeeded();
    const start = await frame.boundingBox();
    for (const name of ['Intelligence', 'Quantum', 'Intelligent systems']) {
      await frame.getByRole('button', { name: 'Show ' + name, exact: true }).click();
      expect((await frame.boundingBox()).height).toBeCloseTo(start.height, 0);
      expect(start.height).toBeLessThan(470);
    }
    await page.goto('/artificial-intelligence#ai-challenge');
    const approach = page.locator('#ai-challenge');
    const illustrations = approach.locator('.ai-approach-art');
    await expect(illustrations).toHaveCount(3);
    for (const illustration of await illustrations.all()) {
      const box = await illustration.boundingBox();
      expect(box.height).toBeGreaterThan(0);
      expect(box.height).toBeLessThanOrEqual(width <= 600 ? 90 : 240);
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    if (width >= 768) {
      const header = await page.locator('.shared-navbar').boundingBox();
      expect((await approach.boundingBox()).height + header.height).toBeLessThanOrEqual(page.viewportSize().height);
    }
    await page.goto('/products');
    await expect(page.locator('.off-product-art > span').first()).toHaveCSS('writing-mode', 'horizontal-tb');
    const featured = page.locator('.off-featured');
    await expect(featured).toHaveCount(2);
    const first = await featured.first().boundingBox();
    const second = await featured.last().boundingBox();
    if (width > 700) {
      expect(second.y).toBeCloseTo(first.y, 0);
      expect(second.width).toBeCloseTo(first.width, 0);
      expect(second.height).toBeCloseTo(first.height, 0);
    } else {
      expect(second.y).toBeGreaterThanOrEqual(first.y + first.height);
    }
    await page.goto('/services');
    const grid = page.locator('.off-service-grid');
    await expect(grid.locator('article')).toHaveCount(6);
    const columns = await grid.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    expect(columns).toBe(width >= 768 ? 3 : width > 520 ? 2 : 1);
    for (const card of await grid.locator('article').all()) {
      await expect(card.getByRole('heading')).toBeVisible();
      await expect(card.locator('.off-service-description')).toBeVisible();
      const features = card.getByRole('listitem');
      await expect(features).toHaveCount(3);
      for (const feature of await features.all()) await expect(feature).toBeVisible();
    }
    if (width >= 768) {
      const cards = await grid.locator('article').evaluateAll(els => els.map(el => {
        const box = el.getBoundingClientRect();
        return { width: box.width, height: box.height };
      }));
      for (const card of cards) expect(card.height).toBeGreaterThan(card.width);
    }
    await page.goto('/solutions');
    const pathways = page.getByRole('group', { name: 'Institutional pathways' });
    const choices = pathways.getByRole('button');
    const panels = pathways.getByRole('article');
    if (width > 800) {
      await expect(choices).toHaveCount(4);
      await expect(panels).toHaveCount(1);
      for (const choice of await choices.all()) {
        await choice.hover();
        await expect(choice).toHaveAttribute('aria-pressed', 'true');
        await expect(choice).toHaveText(await panels.getByRole('heading').innerText());
        await expect(choice).toHaveCSS('background-image', /linear-gradient/);
        const panelBox = await panels.boundingBox();
        expect(panelBox.x + panelBox.width).toBeLessThanOrEqual((await choice.boundingBox()).x);
        await expect(panels.getByRole('listitem')).toHaveCount(3);
        await expect(panels.getByRole('link')).toBeVisible();
      }
      await choices.first().focus();
      await page.keyboard.press('Tab');
      await expect(panels.getByRole('link')).toBeFocused();
    } else {
      await expect(choices).toHaveCount(0);
      await expect(panels).toHaveCount(4);
      for (const panel of await panels.all()) {
        await expect(panel.getByRole('heading')).toBeVisible();
        await expect(panel.getByRole('listitem')).toHaveCount(3);
        await expect(panel.getByRole('link')).toBeVisible();
        expect(await panel.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
      }
    }
  });
}
