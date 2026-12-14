import { test, expect, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/enlace-saltar-contenido/', '/en/components/skip-link/', '/ca/components/enllac-saltar-contingut/'];
const css = (el: Locator, prop: string) => el.evaluate((n, p) => getComputedStyle(n).getPropertyValue(p), prop);

test.describe('Skip link', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('is visually hidden until it gets focus, but stays in the accessibility tree', async ({ page }) => {
    await page.goto(PAGES[0]);
    const skip = page.locator('body > .es-skip-link');
    const box = await skip.boundingBox();
    expect(box?.width).toBeLessThanOrEqual(1);
    expect(box?.height).toBeLessThanOrEqual(1);
    await expect(page.getByRole('link', { name: 'Saltar al contenido principal' }).first()).toBeAttached();
  });

  test.describe('keyboard', () => {
    test.skip(({ isMobile }) => isMobile, 'keyboard tests run on desktop');

    test('first Tab shows it as in Penpot: yellow box, 12×16 padding, dark underlined text, 48px tall', async ({ page }) => {
      await page.goto(PAGES[1]);
      const skip = page.locator('body > .es-skip-link');
      await page.keyboard.press('Tab');
      await expect(skip).toBeFocused();
      expect(await css(skip, 'background-color')).toBe('rgb(255, 221, 0)'); // color.link.focus-bg
      expect(await css(skip, 'color')).toBe('rgb(17, 24, 39)'); // color.link.focus-text
      expect(await css(skip, 'padding')).toBe('12px 16px');
      expect(await css(skip, 'font-size')).toBe('16px');
      expect(await css(skip, 'font-weight')).toBe('400');
      expect(await css(skip, 'text-decoration-line')).toBe('underline');
      const box = await skip.boundingBox();
      expect(box?.height).toBe(48);
      expect(box?.y).toBe(0);
    });

    test('Enter moves focus to <main>, and the next Tab continues from there', async ({ page }) => {
      await page.goto(PAGES[2]);
      await page.keyboard.press('Tab');
      await page.keyboard.press('Enter');
      await expect(page.locator('main#main')).toBeFocused();
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => !!document.activeElement?.closest('main'))).toBe(true);
    });

    test('hides again when focus leaves', async ({ page }) => {
      await page.goto(PAGES[0]);
      const skip = page.locator('body > .es-skip-link');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await expect(skip).not.toBeFocused();
      expect((await skip.boundingBox())?.height).toBeLessThanOrEqual(1);
    });
  });
});
