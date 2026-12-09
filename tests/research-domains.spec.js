import { test, expect } from '@playwright/test';

for (const width of [320, 768, 1440]) {
  test(`How we work carousel at ${width}px`, async ({ browser }) => {
    const touch = width < 900;
    const page = await browser.newPage({ viewport: { width, height: 850 }, hasTouch: touch });
    await page.goto('/research-technology');
    const region = page.getByRole('region', { name: 'How we work', exact: true });
    const track = region.getByRole('group');
    const cards = region.getByRole('article');
    const previous = region.getByRole('button', { name: /Previous/ });
    const next = region.getByRole('button', { name: /Next/ });
    await region.scrollIntoViewIfNeeded();
    await expect(cards).toHaveCount(6);
    await expect(previous).toBeDisabled();
    const visibleCount = width > 900 ? 3 : width > 600 ? 2 : 1;
    expect(await track.evaluate(el => Math.round(el.clientWidth / el.firstElementChild.offsetWidth))).toBe(visibleCount);
    await expect(cards.first().getByText('Start with a real-world question.')).toBeInViewport();
    if (!touch) {
      await cards.first().hover();
      await expect(cards.first()).toHaveCSS('background-color', 'rgb(255, 255, 255)');
      await expect(cards.first().locator('h3')).toHaveCSS('color', 'rgb(17, 17, 17)');
    }
    for (let i = 1; i <= 6 - visibleCount; i++) {
      if (touch) await next.tap(); else await next.click();
      await expect.poll(() => track.evaluate(el => Math.round(el.scrollLeft / (el.children[1].offsetLeft - el.children[0].offsetLeft)))).toBe(i);
    }
    await expect(next).toBeDisabled();
    await expect(cards.last().getByText('Apply the research')).toBeInViewport();
    await track.focus();
    await page.keyboard.press('ArrowLeft');
    await expect(next).toBeEnabled();
    await page.close();
  });
}

for (const width of [320, 390, 768, 1440]) {
  test(`Research cards and focus details at ${width}px`, async ({ browser }, testInfo) => {
    const page = await browser.newPage({ viewport: { width, height: 900 }, hasTouch: width < 900, isMobile: width < 768 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/research-technology');
    await page.locator('.research-domain-explorer').scrollIntoViewIfNeeded();
    const tabs = page.getByRole('tablist', { name: 'Research domains' });
    await expect(tabs.getByRole('tab')).toHaveCount(4);
    await expect(page.locator('.research-ticker')).toHaveCount(0);
    await page.getByRole('button', { name: 'Pause research domains' }).click();
    const panel = page.getByRole('tabpanel');
    for (const name of ['Applied AI', 'Generative AI', 'Quantum', 'DeepTech']) {
      await tabs.getByRole('tab', { name: new RegExp(name) }).click();
      await expect(tabs.getByRole('tab', { name: new RegExp(name) })).toHaveAttribute('aria-selected', 'true');
      await expect(panel.locator('h3')).toBeVisible();
      await expect(panel.locator('.research-capabilities li')).toHaveCount(3);
      await panel.locator('summary').click();
      await expect(panel.locator('details')).toHaveAttribute('open', '');
      await expect(panel.locator('details li').first()).toBeVisible();
      await panel.locator('summary').click();
    }
    await tabs.getByRole('tab', { name: /Applied AI/ }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(tabs.getByRole('tab', { name: /Generative AI/ })).toBeFocused();
    await page.keyboard.press('End');
    await expect(tabs.getByRole('tab', { name: /DeepTech/ })).toBeFocused();
    await page.keyboard.press('Home');
    await expect(tabs.getByRole('tab', { name: /Applied AI/ })).toBeFocused();
    const sizes = await page.evaluate(() => {
      const explorer = document.querySelector('.research-domain-explorer');
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        heading: parseFloat(getComputedStyle(document.querySelector('#quantum-lab-title')).fontSize),
        tab: parseFloat(getComputedStyle(explorer.querySelector('strong')).fontSize),
        clipped: [...explorer.querySelectorAll('button,h3,p,li')].filter(e => e.checkVisibility()).some(e => { const r = e.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth + 1; }),
      };
    });
    expect(sizes.overflow).toBeLessThanOrEqual(1);
    expect(sizes.heading).toBeLessThanOrEqual(36);
    expect(sizes.tab).toBeLessThanOrEqual(16);
    expect(sizes.clipped).toBe(false);
    expect(errors).toEqual([]);
    await page.locator('#quantum-lab-title').evaluate(e => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await page.waitForTimeout(450);
    await page.screenshot({ path: testInfo.outputPath('research-section.png') });
    await page.close();
  });
}

test('Repeated closing campaign is absent from every route', async ({ page }) => {
  const routes = ['/', '/about', '/artificial-intelligence', '/research-technology', '/products', '/products/deeptech-career-compass', '/products/nxtmove', '/services', '/platforms', '/platforms/nyeras-lms', '/solutions', '/partnerships', '/contact', '/privacy-policy', '/terms', '/cookie-preferences'];
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator('main h1')).toBeVisible();
    await expect(page.locator('.off-close')).toHaveCount(0);
    await expect(page.getByText(/Bring your next/)).toHaveCount(0);
    await expect(page.locator('.site-footer')).toBeVisible();
    await expect(page.locator('.site-footer a[href="/contact"]')).toHaveCount(1);
  }
});
