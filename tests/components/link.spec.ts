import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/enlace/', '/en/components/link/', '/ca/components/enllac/'];
const css = (el: Locator, prop: string) => el.evaluate((n, p) => getComputedStyle(n).getPropertyValue(p), prop);
/** Focus as a keyboard user would, so :focus-visible applies. */
const keyboardFocus = async (page: Page, el: Locator) => { await page.keyboard.press('Shift'); await el.focus(); };

test.describe('Link', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot Default: link blue, underlined, takes the surrounding text style', async ({ page }) => {
    await page.goto(PAGES[0]);
    const link = page.locator('.example .es-link').first();
    expect(await css(link, 'color')).toBe('rgb(26, 75, 140)'); // #1A4B8C color.link.default
    expect(await css(link, 'text-decoration-line')).toBe('underline');
    expect(await css(link, 'font-size')).toBe('16px');
    expect(await css(link, 'font-weight')).toBe('400');
  });

  test('matches Penpot Hover: darker blue', async ({ page, isMobile }) => {
    test.skip(isMobile, 'no hover on touch');
    await page.goto(PAGES[0]);
    const link = page.locator('.example .es-link').first();
    await link.hover();
    expect(await css(link, 'color')).toBe('rgb(18, 58, 110)'); // #123A6E color.link.hover
  });

  test('matches Penpot Focus: yellow highlight, dark text, dark bar', async ({ page }) => {
    await page.goto(PAGES[0]);
    const link = page.locator('.example .es-link').first();
    await keyboardFocus(page, link);
    expect(await css(link, 'background-color')).toBe('rgb(255, 221, 0)'); // #FFDD00
    expect(await css(link, 'color')).toBe('rgb(17, 24, 39)'); // #111827
    expect(await css(link, 'box-shadow')).toContain('rgb(17, 24, 39) 0px 4px');
    expect(await css(link, 'outline-width')).toBe('3px'); // transparent, for forced colours
  });

  test('inverse: white on dark, focus still yellow with dark text', async ({ page }) => {
    await page.goto(PAGES[0]);
    const link = page.locator('.example .es-link--inverse');
    expect(await css(link, 'color')).toBe('rgb(255, 255, 255)');
    await keyboardFocus(page, link);
    expect(await css(link, 'background-color')).toBe('rgb(255, 221, 0)');
    expect(await css(link, 'color')).toBe('rgb(17, 24, 39)');
  });

  test('Tab reaches the link and Enter follows it', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard tests run on desktop');
    await page.goto(PAGES[0]);
    const link = page.locator('.example .es-link').first();
    await page.locator('main h1').evaluate((h) => { h.setAttribute('tabindex', '-1'); (h as HTMLElement).focus(); });
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#$/);
  });
});
