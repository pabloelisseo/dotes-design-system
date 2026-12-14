import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/texto-de-advertencia/', '/en/components/warning-text/', '/ca/components/text-dadvertencia/'];
const PREFIX = ['Advertencia', 'Warning', 'Advertència'];

test.describe('Warning text', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot: 36px dark circle, white 20px "!", 16px gap, bold text', async ({ page }) => {
    await page.goto(PAGES[0]);
    const el = page.locator('.example .es-warning-text');
    const icon = el.locator('.es-warning-text__icon');
    const s = await icon.evaluate((n) => {
      const c = getComputedStyle(n);
      return { w: c.width, h: c.height, r: c.borderRadius, bg: c.backgroundColor, c: c.color, fs: c.fontSize, fw: c.fontWeight };
    });
    expect(s).toEqual({ w: '36px', h: '36px', r: '50%', bg: 'rgb(17, 24, 39)', c: 'rgb(255, 255, 255)', fs: '20px', fw: '700' });
    const text = el.locator('.es-warning-text__text');
    const t = await text.evaluate((n) => [getComputedStyle(n).fontSize, getComputedStyle(n).fontWeight, getComputedStyle(n).color]);
    expect(t).toEqual(['16px', '700', 'rgb(17, 24, 39)']);
    const ib = (await icon.boundingBox())!;
    const tb = (await text.boundingBox())!;
    expect(Math.round(tb.x - (ib.x + ib.width))).toBe(16);
  });

  for (const [i, path] of PAGES.entries()) {
    test(`icon is hidden, "${PREFIX[i]}" is read out: ${path}`, async ({ page }) => {
      await page.goto(path);
      const el = page.locator('.example .es-warning-text');
      await expect(el.locator('.es-warning-text__icon')).toHaveAttribute('aria-hidden', 'true');
      const hidden = el.locator('.es-visually-hidden');
      await expect(hidden).toHaveText(PREFIX[i]);
      const b = (await hidden.boundingBox())!;
      expect(b.width).toBeLessThanOrEqual(1);
      expect(b.height).toBeLessThanOrEqual(1);
      await expect(el).toMatchAriaSnapshot(`- strong: /^${PREFIX[i]} \\S/`);
    });
  }
});
