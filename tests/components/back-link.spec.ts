import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/enlace-volver/', '/en/components/back-link/', '/ca/components/enllac-enrere/'];
const css = (el: Locator, prop: string, pseudo?: string) =>
  el.evaluate((n, [p, ps]) => getComputedStyle(n, ps ?? null).getPropertyValue(p!), [prop, pseudo] as const);
const keyboardFocus = async (page: Page, el: Locator) => { await page.keyboard.press('Shift'); await el.focus(); };

test.describe('Back link', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot: 8×12 chevron, 8px gap, 16px regular underlined dark text, 24px tall', async ({ page }) => {
    await page.goto(PAGES[0]);
    const link = page.locator('.example .es-back-link').first();
    expect(await css(link, 'color')).toBe('rgb(17, 24, 39)'); // color.text.primary
    expect(await css(link, 'font-size')).toBe('16px');
    expect(await css(link, 'font-weight')).toBe('400');
    expect(await css(link, 'text-decoration-line')).toBe('underline');
    expect(await css(link, 'column-gap')).toBe('8px');
    expect(await css(link, 'width', '::before')).toBe('8px');
    expect(await css(link, 'height', '::before')).toBe('12px');
    expect((await link.boundingBox())?.height).toBe(24);
  });

  test('focus: yellow highlight with dark text', async ({ page }) => {
    await page.goto(PAGES[0]);
    const link = page.locator('.example .es-back-link').first();
    await keyboardFocus(page, link);
    expect(await css(link, 'background-color')).toBe('rgb(255, 221, 0)');
    expect(await css(link, 'color')).toBe('rgb(17, 24, 39)');
    expect(await css(link, 'box-shadow')).toContain('rgb(17, 24, 39) 0px 4px');
  });

  test('inverse: white text and chevron', async ({ page }) => {
    await page.goto(PAGES[1]);
    const link = page.locator('.example .es-back-link--inverse');
    expect(await css(link, 'color')).toBe('rgb(255, 255, 255)');
    expect(await css(link, 'background-color', '::before')).toBe('rgb(255, 255, 255)');
  });
});
