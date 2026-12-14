import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/ruta-de-navegacion/', '/en/components/breadcrumbs/', '/ca/components/ruta-de-navegacio/'];
const LABELS = ['Ruta de navegación', 'Breadcrumb', 'Ruta de navegació'];

test.describe('Breadcrumbs', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  for (const [i, path] of PAGES.entries()) {
    test(`named nav with an ordered list: ${path}`, async ({ page }) => {
      await page.goto(path);
      const nav = page.getByRole('navigation', { name: LABELS[i], exact: true });
      await expect(nav).toBeVisible();
      await expect(nav.locator('ol > li')).toHaveCount(3);
      await expect(nav.getByRole('listitem')).toHaveCount(3);
    });
  }

  test('matches Penpot: 14px underlined primary-colour links, 6×10 secondary chevron with 8px each side', async ({ page }) => {
    await page.goto(PAGES[0]);
    const nav = page.locator('.example .es-breadcrumbs');
    const link = nav.locator('a').first();
    const s = await link.evaluate((n) => [getComputedStyle(n).color, getComputedStyle(n).fontSize, getComputedStyle(n).textDecorationLine, getComputedStyle(n).lineHeight]);
    expect(s).toEqual(['rgb(17, 24, 39)', '14px', 'underline', '21px']);

    const items = nav.locator('li');
    expect(await items.first().evaluate((n) => getComputedStyle(n, '::before').content)).toBe('none');
    const sep = await items.nth(1).evaluate((n) => {
      const c = getComputedStyle(n, '::before');
      return [c.width, c.height, c.backgroundColor, c.marginLeft, c.marginRight];
    });
    expect(sep).toEqual(['6px', '10px', 'rgb(75, 85, 99)', '8px', '8px']);
    const a = (await nav.locator('a').nth(0).boundingBox())!;
    const b = (await nav.locator('a').nth(1).boundingBox())!;
    expect(Math.round(b.x - (a.x + a.width))).toBe(22);
  });

  test('keyboard focus gives links the yellow highlight', async ({ page }) => {
    await page.goto(PAGES[0]);
    const link = page.locator('.example .es-breadcrumbs a').nth(1);
    await link.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    const s = await link.evaluate((n) => [getComputedStyle(n).backgroundColor, getComputedStyle(n).color]);
    expect(s).toEqual(['rgb(255, 221, 0)', 'rgb(17, 24, 39)']);
  });

  test('--collapse-on-mobile keeps only the first and last items on narrow screens', async ({ page }, info) => {
    await page.goto(PAGES[0]);
    const nav = page.locator('.example .es-breadcrumbs');
    await nav.evaluate((n) => n.classList.add('es-breadcrumbs--collapse-on-mobile'));
    const items = nav.locator('li');
    await expect(items.first()).toBeVisible();
    await expect(items.last()).toBeVisible();
    if (info.project.name === 'mobile') await expect(items.nth(1)).toBeHidden();
    else await expect(items.nth(1)).toBeVisible();
  });
});
