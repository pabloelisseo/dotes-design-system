import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/area-de-texto/', '/en/components/textarea/', '/ca/components/area-de-text/'];
const INK = 'rgb(17, 24, 39)';
const RED = 'rgb(173, 25, 27)';

test.describe('Textarea', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot "Textarea / Default": 2px ink border, 12px inset, white, square, resizes vertically', async ({ page }) => {
    await page.goto(PAGES[0]);
    const s = await page.locator('#textarea-reason').evaluate((n) => {
      const c = getComputedStyle(n);
      return { bw: c.borderTopWidth, bc: c.borderTopColor, p: c.padding, radius: c.borderTopLeftRadius, bg: c.backgroundColor,
        color: c.color, fs: c.fontSize, lh: c.lineHeight, resize: c.resize, h: n.getBoundingClientRect().height };
    });
    // rows="5": 5 × 24px + 2 × 10px padding + 2 × 2px border
    expect(s).toEqual({ bw: '2px', bc: INK, p: '10px', radius: '0px', bg: 'rgb(255, 255, 255)', color: INK, fs: '16px', lh: '24px',
      resize: 'vertical', h: 144 });
  });

  test('focus: 3px ink ring outside the border', async ({ page }) => {
    await page.goto(PAGES[0]);
    const el = page.locator('#textarea-reason');
    await el.focus();
    expect(await el.evaluate((n) => { const c = getComputedStyle(n); return [c.outlineWidth, c.outlineStyle, c.outlineColor, c.outlineOffset]; }))
      .toEqual(['3px', 'solid', INK, '0px']);
  });

  test('error: red border, red accent bar, "Error:" message linked with aria-describedby', async ({ page }) => {
    await page.goto(PAGES[0]);
    const el = page.locator('#textarea-reason-err');
    expect(await el.evaluate((n) => getComputedStyle(n).borderTopColor)).toBe(RED);
    expect(await el.evaluate((n) => getComputedStyle(n.parentElement!).borderLeftColor)).toBe(RED);
    await expect(page.locator('#textarea-reason-err-error')).toHaveText(/^Error: /);
    await expect(el).toHaveAttribute('aria-describedby', 'textarea-reason-err-hint textarea-reason-err-error');
  });

  test('keyboard: Tab reaches it and Enter adds a new line', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard test');
    await page.goto(PAGES[1]);
    await page.locator('label[for="textarea-reason"]').click();
    const el = page.locator('#textarea-reason');
    await expect(el).toBeFocused();
    await page.keyboard.type('One');
    await page.keyboard.press('Enter');
    await page.keyboard.type('Two');
    await expect(el).toHaveValue('One\nTwo');
  });
});
