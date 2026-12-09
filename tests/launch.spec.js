import { test, expect } from '@playwright/test';

const routes = ['/', '/about', '/artificial-intelligence', '/research-technology', '/products', '/products/deeptech-career-compass', '/products/nxtmove', '/services', '/platforms', '/platforms/nyeras-lms', '/solutions', '/partnerships', '/contact', '/privacy-policy', '/terms', '/cookie-preferences'];

for (const width of [390, 1440]) {
  test(`Navigation marks the current page on all routes at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const path of routes) {
      await page.goto(path);
      await expect(page.locator('main h1')).toBeVisible();
      let menu = page.locator('.shared-navbar');
      if (width < 768) {
        await page.getByRole('button', { name: 'Open navigation' }).click();
        menu = page.getByRole('dialog', { name: 'Navigation' });
      } else {
        const group = menu.locator('button[data-active="true"]');
        if (await group.count()) await group.click();
      }
      const current = menu.locator('a[aria-current="page"]');
      await expect(current).toHaveCount(1);
      await expect(current).toHaveAttribute('href', path);
      await expect(current).toBeVisible();
      expect(await current.locator('.nav-page-label').evaluate(el => getComputedStyle(el, '::before').width)).toBe('6px');
      if (width < 768) await page.keyboard.press('Escape');
      const footerLink = page.locator(`.site-footer a[href="${path}"]`);
      if (await footerLink.count()) await expect(footerLink).toHaveAttribute('aria-current', 'page');
    }
  });
}

for (const width of [320, 390, 768, 1440]) {
  test.describe(`${width}px layout`, () => {
    test.use({ viewport: { width, height: 900 }, isMobile: width < 768, hasTouch: width < 900 });
    for (const route of routes) test(route, async ({ page }, testInfo) => {
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const failures = [];
      page.on('response', response => { if (response.status() >= 400 && response.url().startsWith('http://127.0.0.1')) failures.push(response.url()); });
      await page.goto(route);
      await expect(page.locator('main h1')).toBeVisible();
      await page.waitForTimeout(600);
      await expect(page.locator('main h1')).toHaveCSS('font-family', /Roboto/);
      // All copy must settle visibly, including on reverse scroll and deep links.
      for (const selector of ['main h1', 'main > section:last-child', '.site-footer']) {
        const target = page.locator(selector).first();
        if (await target.count()) { await target.scrollIntoViewIfNeeded(); await page.waitForTimeout(480); }
      }
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.waitForTimeout(500);
      const metrics = await page.evaluate(() => {
        const h1 = document.querySelector('main h1');
        let opacity = 1;
        for (let e = h1; e; e = e.parentElement) opacity *= Number(getComputedStyle(e).opacity);
        const clipped = [...document.querySelectorAll('main h1, main h2, main h3, main p, .site-footer a')].filter(e => {
          if (!e.checkVisibility() || e.closest('[aria-hidden="true"],.off-layer-composition,.off-domain-ticker')) return false;
          const r = e.getBoundingClientRect();
          return r.width > 0 && (r.left < -2 || r.right > innerWidth + 2);
        }).map(e => ({ text: e.textContent.slice(0,80), class: e.className }));
        return { width: innerWidth, overflow: document.documentElement.scrollWidth - innerWidth, opacity, clipped, font: getComputedStyle(h1).fontFamily };
      });
      expect(metrics.overflow, JSON.stringify(metrics)).toBeLessThanOrEqual(1);
      expect(metrics.opacity).toBeGreaterThanOrEqual(.99);
      expect(metrics.clipped, JSON.stringify(metrics.clipped)).toEqual([]);
      const hero = page.locator('main .hero, main .off-hero, main .ai-hero, main .quantum-hero, main .partnership-intro, main .legal-heading').first();
      const opening = await hero.boundingBox();
      if (route === '/' && width >= 768 && width <= 1024 && width < page.viewportSize().height) {
        // The portrait-tablet homepage intentionally fits its hero to the copy and poster.
        expect(opening.height).toBeLessThan(page.viewportSize().height);
        const controls = await page.locator('.visual-controls').boundingBox();
        expect(controls.y + controls.height).toBeLessThanOrEqual(opening.y + opening.height);
      } else {
        expect(opening.y + opening.height, 'The next section must start below the opening viewport').toBeGreaterThanOrEqual(899);
      }
      expect(errors).toEqual([]);
      expect(failures).toEqual([]);
      if (width === 390 || width === 1440) await page.screenshot({ path: testInfo.outputPath('page.png'), fullPage: true });
      if (width < 900) expect(await page.locator('canvas').count()).toBe(0);
      if (route === '/products') await expect(page.getByText('AI Prototyping & Applied Innovation', { exact: true })).toHaveCount(0);
    });
  });
}

test('Mobile navigation, return home and contact typing', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  const menu = page.getByRole('dialog', { name: 'Navigation' });
  await expect(menu).toBeVisible();
  await menu.locator('summary').filter({ hasText: 'Discover' }).click();
  await menu.getByRole('link', { name: 'Artificial Intelligence', exact: true }).click();
  await expect(page).toHaveURL(/artificial-intelligence/);
  await expect(page.locator('main h1')).toBeVisible();
  await page.getByRole('link', { name: 'NavQriti home', exact: true }).first().click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('main h1')).toContainText('Creating');
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Prepare enquiry' }).first().click();
  await expect(page.locator('dialog[open]')).toBeVisible();
  const fields = page.locator('dialog[open] input:not([type=checkbox]):not([type=hidden]), dialog[open] textarea');
  for (const field of await fields.all()) await field.fill((await field.getAttribute('type')) === 'email' ? 'review@example.com' : 'Mobile layout review');
  const overflow = await page.locator('dialog[open]').evaluate(e => e.scrollWidth - e.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await expect(page.locator('body')).not.toHaveCSS('position', 'fixed');
  await page.close();
});

test('Reduced motion, refresh, history and readable selection', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await page.goto('/products');
  await expect(page.locator('main h1')).toBeVisible();
  await page.locator('.site-footer a[href="/artificial-intelligence"]').click();
  await expect(page).toHaveURL(/artificial-intelligence/);
  await page.reload();
  await expect(page.locator('main h1')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/products/);
  await expect(page.locator('main h1')).toBeVisible();
  expect(await page.locator('canvas').count()).toBe(0);
  await page.goto('/');
  const color = await page.locator('.brand-wordmark').evaluate(e => getComputedStyle(e, '::selection').color);
  expect(color).toBe('rgb(255, 255, 255)');
  await page.close();
});

for (const width of [390, 1440]) {
  test(`Homepage typewriter reveals both lines in order without reflow at ${width}px`, async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width, height: 900 }, hasTouch: width === 390 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const title = page.getByRole('heading', { name: 'Creating what’s next.', level: 1 });
    const frames = await title.evaluate(async heading => {
      await document.fonts.ready;
      const glyphs = [...heading.querySelectorAll('reveal-word > *')];
      const sample = () => ({
        letters: glyphs.filter(el => Number(getComputedStyle(el).opacity) === 1).map(el => el.textContent).join(''),
        height: heading.getBoundingClientRect().height,
      });
      const full = sample();
      heading.style.animation = 'none';
      void heading.offsetWidth;
      heading.style.removeProperty('animation');
      const typing = heading.getAnimations().find(animation => animation.animationName === 'hero-type-in');
      typing.pause();
      return [65 * 4 + 1, 65 * 8 + 1, typing.effect.getTiming().duration].map(time => {
        typing.currentTime = time;
        return { ...sample(), fullHeight: full.height };
      });
    });
    expect(frames.map(frame => frame.letters)).toEqual(['Crea', 'Creating', 'Creatingwhat’snext.']);
    for (const frame of frames) expect(frame.height).toBe(frame.fullHeight);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(title).toHaveCSS('animation-name', 'none');
    await page.close();
  });
}

test('Home hover feedback resets and respects motion preference', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const letter = page.locator('.hero-line hover-letter').first();
  await letter.hover();
  await expect(letter).toHaveCSS('color', 'rgb(103, 232, 249)');
  await page.mouse.move(2, 2);
  await expect(letter).toHaveCSS('transform', 'none');
  const contact = page.locator('.nav-contact');
  await contact.hover();
  await expect(contact).toHaveCSS('background-color', 'rgb(247, 247, 245)');
  await expect(contact).toHaveCSS('color', 'rgb(5, 5, 5)');
  await page.getByRole('button', { name: 'Pause animations', exact: true }).click();
  await letter.hover();
  await expect(letter).toHaveCSS('transform', 'none');
  await expect(letter).not.toHaveCSS('color', 'rgb(103, 232, 249)');
});

test('Home showcase is a minimal slideshow with keyboard controls', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.goto('/');
  await expect(page.locator('main > section')).toHaveCount(5);
  expect(await page.locator('main > section').evaluateAll(sections => sections.map(section => section.id))).toEqual(['home', 'frontiers', 'about', 'vision-mission', 'collaborate']);
  await expect(page.locator('.hero-actions a')).toHaveAttribute('href', '/research-technology');
  await page.locator('#vision-mission').scrollIntoViewIfNeeded();
  expect(await page.locator('#vision-mission video').count()).toBe(0);
  const current = page.locator('#vision-mission .story-slide.is-active img');
  await expect(current).toHaveAttribute('src', /approach\/discover/);
  await page.getByRole('button', { name: 'Next slide' }).click();
  await expect(current).toHaveAttribute('src', /approach\/develop/);
  await page.locator('#vision-mission .story-stage').focus();
  await page.keyboard.press('ArrowRight');
  await expect(current).toHaveAttribute('src', /approach\/deploy/);
  await page.getByRole('button', { name: 'Show discover' }).click();
  await expect(current).toHaveAttribute('src', /approach\/discover/);
  await page.close();
});

test('Approach slides keep the caption left and artwork right at every size', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const stage = page.locator('.story-stage');
  await expect(page.locator('#vision-mission')).toHaveCSS('background-color', 'rgb(0, 0, 0)');
  await expect(stage).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  for (const width of [320, 390, 786, 1440]) {
    await page.setViewportSize({ width, height: 880 });
    await stage.scrollIntoViewIfNeeded();
    const frame = await stage.boundingBox();
    for (const name of ['discover', 'create', 'deploy']) {
      await page.getByRole('button', { name: 'Show ' + name }).click();
      const slide = stage.locator('.is-active');
      const caption = await slide.locator('figcaption').boundingBox();
      const art = slide.locator('img');
      await expect.poll(() => art.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
      const image = await art.boundingBox();
      expect(caption.x + caption.width).toBeLessThanOrEqual(image.x + 1);
      expect(image.x + image.width).toBeLessThanOrEqual(frame.x + frame.width);
      expect((await stage.boundingBox()).height).toBe(frame.height);
    }
    const wrap = await page.locator('.story-wrap').boundingBox();
    for (const neighbor of ['#about', '#collaborate']) {
      const bounds = await page.locator(neighbor + ' > .container').boundingBox();
      expect(wrap.x).toBeCloseTo(bounds.x, 0);
      expect(wrap.width).toBeCloseTo(bounds.width, 0);
      const padding = await page.locator(neighbor).evaluate(el => getComputedStyle(el).paddingBlock);
      await expect(page.locator('#vision-mission')).toHaveCSS('padding-block', padding);
    }
    expect(frame.height).toBeLessThan(320);
    if (width === 390 || width === 1440) {
      await page.locator('.story-wrap').screenshot({ path: testInfo.outputPath('approach-' + width + '.png') });
    }
  }
});

test('Approach playback rotates every two seconds and can be paused and resumed', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const section = page.locator('#vision-mission');
  await section.scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Show discover' }).click();
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 1000));
  await page.getByRole('button', { name: 'Play slideshow' }).click();
  await page.clock.runFor(100);
  const active = section.locator('.story-slide.is-active h3');
  await expect(active).toHaveText('Questions worth exploring.');
  for (const title of ['Ideas made buildable.', 'Impact in the real world.', 'Questions worth exploring.']) {
    await page.clock.fastForward(2000);
    await expect(active).toHaveText(title);
  }
  await page.getByRole('button', { name: 'Pause slideshow' }).click();
  await page.clock.fastForward(4000);
  await expect(active).toHaveText('Questions worth exploring.');
});
