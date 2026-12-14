import { test, expect, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/aviso-de-fase/', '/en/components/phase-banner/', '/ca/components/avis-de-fase/'];
const css = (el: Locator, prop: string) => el.evaluate((n, p) => getComputedStyle(n).getPropertyValue(p), prop);

test.describe('Phase banner', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot: 10px vertical padding, tag then 14px message 12px apart', async ({ page, isMobile }) => {
    await page.goto(PAGES[0]);
    const banner = page.locator('.example .es-phase-banner').first();
    expect(await css(banner, 'padding-top')).toBe('10px');
    expect(await css(banner, 'padding-bottom')).toBe('10px');
    const tag = banner.locator('.es-tag');
    const text = banner.locator('.es-phase-banner__text');
    expect(await css(tag, 'font-size')).toBe('16px');
    expect(await css(tag, 'font-weight')).toBe('700');
    expect(await css(tag, 'background-color')).toBe('rgb(234, 241, 250)');
    expect(await css(text, 'font-size')).toBe('14px');
    expect(await css(text, 'color')).toBe('rgb(17, 24, 39)');
    const [t, m] = [await tag.boundingBox(), await text.boundingBox()];
    expect(Math.round(m!.x - (t!.x + t!.width))).toBe(12);
    if (!isMobile) expect((await banner.boundingBox())?.height).toBe(52); // Penpot: 52
  });

  test('the site shows its own phase banner under the header', async ({ page }) => {
    await page.goto(PAGES[1]);
    const banner = page.locator('header > .site-width > .es-phase-banner');
    await expect(banner.locator('.es-tag')).toHaveText('Exploration');
    const header = await page.locator('header > .es-header').boundingBox();
    const b = await banner.boundingBox();
    expect(b!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
  });
});
