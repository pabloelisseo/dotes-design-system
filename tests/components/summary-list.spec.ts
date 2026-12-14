import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/lista-de-resumen/', '/en/components/summary-list/', '/ca/components/llista-de-resum/'];

test.describe('Summary list', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot: 12px row padding, 1px subtle divider, bold key, link action', async ({ page }) => {
    await page.goto(PAGES[0]);
    const row = page.locator('.example .es-summary-list').first().locator('.es-summary-list__row').first();
    const s = await row.evaluate((n) => {
      const c = getComputedStyle(n);
      const k = getComputedStyle(n.querySelector('dt')!);
      const v = getComputedStyle(n.querySelector('.es-summary-list__value')!);
      const a = getComputedStyle(n.querySelector('.es-summary-list__actions a')!);
      return { pt: c.paddingTop, pb: c.paddingBottom, bb: c.borderBottomWidth, bbc: c.borderBottomColor, kw: k.fontWeight, vw: v.fontWeight, fs: v.fontSize, ac: a.color, ad: a.textDecorationLine };
    });
    expect(s).toEqual({ pt: '12px', pb: '12px', bb: '1px', bbc: 'rgb(209, 213, 219)', kw: '700', vw: '400', fs: '16px', ac: 'rgb(26, 75, 140)', ad: 'underline' });
  });

  test('desktop columns: key 25%, value 50%, 24px gaps', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'Stacks on narrow screens');
    await page.goto(PAGES[0]);
    const row = page.locator('.example .es-summary-list').first().locator('.es-summary-list__row').first();
    const r = (await row.boundingBox())!;
    const k = (await row.locator('dt').boundingBox())!;
    const v = (await row.locator('.es-summary-list__value').boundingBox())!;
    const a = (await row.locator('.es-summary-list__actions').boundingBox())!;
    expect(Math.abs(k.width - r.width * 0.25)).toBeLessThan(1);
    expect(Math.abs(v.width - r.width * 0.5)).toBeLessThan(1);
    expect(Math.round(v.x - (k.x + k.width))).toBe(24);
    expect(Math.round(a.x - (v.x + v.width))).toBe(24);
    expect(k.y).toBe(v.y);

    // Without an action, the value takes the free space.
    const row2 = page.locator('.example .es-summary-list').nth(1).locator('.es-summary-list__row').first();
    const r2 = (await row2.boundingBox())!;
    const v2 = (await row2.locator('.es-summary-list__value').boundingBox())!;
    expect(Math.round(v2.x + v2.width)).toBe(Math.round(r2.x + r2.width));
  });

  test('narrow screens: key, value and action stack', async ({ page }, info) => {
    test.skip(info.project.name !== 'mobile', 'Mobile only');
    await page.goto(PAGES[0]);
    const row = page.locator('.example .es-summary-list').first().locator('.es-summary-list__row').first();
    const k = (await row.locator('dt').boundingBox())!;
    const v = (await row.locator('.es-summary-list__value').boundingBox())!;
    const a = (await row.locator('.es-summary-list__actions').boundingBox())!;
    expect(v.y).toBeGreaterThanOrEqual(k.y + k.height);
    expect(a.y).toBeGreaterThanOrEqual(v.y + v.height);
    expect(v.x).toBe(k.x);
  });

  test('each action link has a unique accessible name and gets the focus highlight', async ({ page }) => {
    await page.goto(PAGES[0]);
    const list = page.locator('.example .es-summary-list').first();
    for (const name of ['Cambiar nombre', 'Cambiar DNI', 'Cambiar oficina', 'Cambiar fecha']) {
      await expect(list.getByRole('link', { name, exact: true })).toHaveCount(1);
    }
    const link = list.getByRole('link', { name: 'Cambiar nombre' });
    await link.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    expect(await link.evaluate((n) => getComputedStyle(n).backgroundColor)).toBe('rgb(255, 221, 0)');
  });
});
