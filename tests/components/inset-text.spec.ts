import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/texto-destacado/', '/en/components/inset-text/', '/ca/components/text-destacat/'];

test.describe('Inset text', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot: 4px subtle accent, 16px gap, 8px vertical padding', async ({ page }) => {
    await page.goto(PAGES[0]);
    const el = page.locator('.example .es-inset-text').first();
    const s = await el.evaluate((n) => {
      const c = getComputedStyle(n);
      return { bl: c.borderLeftWidth, blc: c.borderLeftColor, pl: c.paddingLeft, pt: c.paddingTop, pb: c.paddingBottom };
    });
    expect(s).toEqual({ bl: '4px', blc: 'rgb(209, 213, 219)', pl: '16px', pt: '8px', pb: '8px' });
  });
});
