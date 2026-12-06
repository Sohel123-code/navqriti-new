import { test, expect } from '@playwright/test';

async function contrast(control) {
  return control.evaluate(element => {
    const channels = value => (value.match(/[\d.]+/g) || []).map(Number);
    const luminance = value => channels(value).slice(0, 3).map(c => {
      const n = c / 255;
      return n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4;
    }).reduce((sum, n, i) => sum + n * [.2126, .7152, .0722][i], 0);
    let node = element;
    while (node.parentElement && channels(getComputedStyle(node).backgroundColor)[3] === 0) node = node.parentElement;
    const background = luminance(getComputedStyle(node).backgroundColor);
    const icon = element.querySelector('svg');
    const foreground = luminance(getComputedStyle(icon || element).color);
    return (Math.max(background, foreground) + .05) / (Math.min(background, foreground) + .05);
  });
}

async function checkStates(page, control) {
  const settle = () => control.evaluate(async element => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    await Promise.all(element.getAnimations({ subtree: true })
      .filter(animation => animation instanceof CSSTransition)
      .map(animation => animation.finished.catch(() => {})));
  });
  await control.scrollIntoViewIfNeeded();
  await page.mouse.move(1, 1);
  await settle();
  await expect.poll(() => contrast(control)).toBeGreaterThanOrEqual(4.5);
  await control.hover();
  await settle();
  await expect.poll(() => contrast(control)).toBeGreaterThanOrEqual(4.5);
  await expect(control.locator('svg')).toBeVisible();
  await page.mouse.move(1, 1);
  await page.keyboard.press('Tab');
  await control.focus();
  await settle();
  await expect.poll(() => contrast(control)).toBeGreaterThanOrEqual(4.5);
  await expect(control).toBeFocused();
}

test('Homepage arrows and pause icons remain visible in hover and keyboard states', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  for (const control of await page.locator('.story-arrows button, .frontier-pause, .visual-caption button').all()) {
    await checkStates(page, control);
  }
  const next = page.getByRole('button', { name: 'Next slide', exact: true });
  await page.getByRole('button', { name: 'Show discover' }).click();
  await next.hover();
  await page.locator('.story-controls').screenshot({ path: testInfo.outputPath('slideshow-hover.png') });
  await next.click();
  await expect(page.locator('.story-slide.is-active img')).toHaveAttribute('src', /develop/);
});

test('Shared navigation, footer and collaboration actions retain contrasting icons', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const path of ['/artificial-intelligence', '/research-technology', '/partnerships', '/contact']) {
    await page.goto(path);
    await expect(page.locator('main h1')).toBeVisible();
    for (const selector of ['.nav-contact', '.site-footer-top', '.org-proposal-action']) {
      const control = page.locator(selector);
      if (await control.count()) await checkStates(page, control);
    }
  }
});

for (const width of [320, 390, 768, 1440]) {
  test(`Collaboration timeline fits and links to the institutional enquiry at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/partnerships#collaboration-proposal');
    const section = page.locator('.org-proposal');
    await section.scrollIntoViewIfNeeded();
    await expect(section.locator('li')).toHaveCount(3);
    const bounds = await section.evaluate(element => {
      const cards = [...element.querySelectorAll('li')].map(node => node.getBoundingClientRect());
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        ordered: cards.every((rect, i) => !i || rect.top >= cards[i - 1].bottom),
        clipped: [...element.querySelectorAll('h2,h3,p,a')].some(node => {
          const rect = node.getBoundingClientRect();
          return rect.left < 0 || rect.right > innerWidth + 1;
        }),
      };
    });
    expect(bounds).toEqual({ overflow: 0, ordered: true, clipped: false });
    await section.screenshot({ path: testInfo.outputPath('collaboration.png') });
    await section.getByRole('link', { name: 'Prepare a collaboration enquiry' }).click();
    await expect(page).toHaveURL(/contact\?enquiry=Institutional%20partnership#contact-enquiries/);
    await expect(page.locator('main h1')).toBeVisible();
  });
}
