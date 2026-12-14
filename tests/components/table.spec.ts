import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/tabla/', '/en/components/table/', '/ca/components/taula/'];

test.describe('Table', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('is a real table named by its caption, with scoped headers', async ({ page }) => {
    await page.goto(PAGES[0]);
    const table = page.getByRole('table', { name: 'Tus trámites' });
    await expect(table).toBeVisible();
    await expect(table.getByRole('columnheader')).toHaveText(['Trámite', 'Plazo', 'Estado']);
    for (const th of await table.locator('thead th').all()) await expect(th).toHaveAttribute('scope', 'col');
  });

  test('matches Penpot: 12px cell padding, 24px column gap, 2px dark rule under the header', async ({ page }, info) => {
    await page.goto(PAGES[0]);
    const table = page.locator('.example .es-table').first();
    const s = await table.evaluate((t) => {
      const th = getComputedStyle(t.querySelector('thead th')!);
      const thLast = getComputedStyle(t.querySelector('thead th:last-child')!);
      const td = getComputedStyle(t.querySelector('tbody td')!);
      return {
        th: [th.paddingTop, th.paddingRight, th.paddingBottom, th.paddingLeft, th.fontWeight, th.borderBottomWidth, th.borderBottomColor, th.color],
        thLastPr: thLast.paddingRight,
        td: [td.paddingTop, td.paddingRight, td.paddingBottom, td.fontWeight, td.borderBottomWidth, td.borderBottomColor, td.fontSize],
      };
    });
    expect(s).toEqual({
      th: ['12px', '24px', '12px', '0px', '700', '2px', 'rgb(17, 24, 39)', 'rgb(17, 24, 39)'],
      thLastPr: '0px',
      td: ['12px', '24px', '12px', '400', '1px', 'rgb(209, 213, 219)', '16px'],
    });
    // Penpot: header row 48 + 2px rule, three body rows of 48 + 1px rule = 197px.
    // On narrow screens cells wrap, so only check the height on desktop.
    if (info.project.name === 'mobile') return;
    const head = (await table.locator('thead').boundingBox())!;
    const body = (await table.locator('tbody').boundingBox())!;
    expect(Math.round(body.y + body.height - head.y)).toBe(197);
  });

  test('numeric columns are right-aligned with tabular figures', async ({ page }) => {
    await page.goto(PAGES[0]);
    const table = page.locator('.example .es-table').nth(1);
    for (const sel of ['.es-table__header--numeric', '.es-table__cell--numeric']) {
      const s = await table.locator(sel).first().evaluate((n) => [getComputedStyle(n).textAlign, getComputedStyle(n).fontVariantNumeric]);
      expect(s).toEqual(['right', 'tabular-nums']);
    }
    const cells = await table.locator('.es-table__cell--numeric').all();
    const rights = await Promise.all(cells.map(async (c) => { const b = (await c.boundingBox())!; return Math.round(b.x + b.width); }));
    expect(new Set(rights).size).toBe(1);
  });
});
