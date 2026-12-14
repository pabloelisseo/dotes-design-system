import { test, expect, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/etiqueta/', '/en/components/tag/', '/ca/components/etiqueta/'];
const css = (el: Locator, prop: string) => el.evaluate((n, p) => getComputedStyle(n).getPropertyValue(p), prop);

test.describe('Tag', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot: 4×8 padding, 16px bold, 32px tall', async ({ page }) => {
    await page.goto(PAGES[0]);
    const tag = page.locator('.example .es-tag').first();
    expect(await css(tag, 'padding')).toBe('4px 8px');
    expect(await css(tag, 'font-size')).toBe('16px');
    expect(await css(tag, 'font-weight')).toBe('700');
    expect((await tag.boundingBox())?.height).toBe(32);
  });

  test('matches Penpot colours for the 4 types', async ({ page }) => {
    await page.goto(PAGES[0]);
    const types: [string, string, string][] = [
      ['.es-tag:not([class*="--"])', 'rgb(234, 241, 250)', 'rgb(26, 75, 140)'], // Default: info-bg / action.primary.bg
      ['.es-tag--success', 'rgb(232, 243, 236)', 'rgb(29, 107, 58)'],
      ['.es-tag--error', 'rgb(251, 234, 234)', 'rgb(173, 25, 27)'],
      ['.es-tag--neutral', 'rgb(243, 244, 246)', 'rgb(17, 24, 39)'],
    ];
    for (const [sel, bg, fg] of types) {
      const tag = page.locator(`.example ${sel}`).first();
      expect(await css(tag, 'background-color'), sel).toBe(bg);
      expect(await css(tag, 'color'), sel).toBe(fg);
    }
  });
});
