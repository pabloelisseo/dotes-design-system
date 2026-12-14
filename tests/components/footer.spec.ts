import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/pie-de-pagina/', '/en/components/footer/', '/ca/components/peu-de-pagina/'];
const css = (el: Locator, prop: string) => el.evaluate((n, p) => getComputedStyle(n).getPropertyValue(p), prop);
const keyboardFocus = async (page: Page, el: Locator) => { await page.keyboard.press('Shift'); await el.focus(); };

test.describe('Footer', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot: grey background, 40px padding, rows 24px apart', async ({ page }) => {
    await page.goto(PAGES[0]);
    const footer = page.locator('body > footer.es-footer');
    expect(await css(footer, 'background-color')).toBe('rgb(243, 244, 246)'); // color.surface.subtle
    expect(await css(footer, 'padding-top')).toBe('40px');
    expect(await css(footer, 'padding-bottom')).toBe('40px');
    const links = await footer.locator('.es-footer__links').boundingBox();
    const divider = footer.locator('.es-footer__divider');
    const d = await divider.boundingBox();
    expect(Math.round(d!.y - (links!.y + links!.height))).toBe(24);
    expect(d?.height).toBe(1);
    expect(await css(divider, 'background-color')).toBe('rgb(209, 213, 219)'); // color.border.subtle
    const bottom = await footer.locator('.es-footer__bottom').boundingBox();
    expect(Math.round(bottom!.y - (d!.y + d!.height))).toBe(24);
  });

  test('links: 14px, primary text colour, underlined; focus is yellow', async ({ page }) => {
    await page.goto(PAGES[1]);
    const link = page.locator('body > footer .es-footer__link').first();
    expect(await css(link, 'font-size')).toBe('14px');
    expect(await css(link, 'color')).toBe('rgb(17, 24, 39)');
    expect(await css(link, 'text-decoration-line')).toBe('underline');
    await keyboardFocus(page, link);
    expect(await css(link, 'background-color')).toBe('rgb(255, 221, 0)');
  });

  test('example: lockup and legal text slot', async ({ page }) => {
    await page.goto(PAGES[2]);
    const footer = page.locator('.example__preview footer.es-footer').first();
    const escudo = await footer.locator('.es-footer__escudo').boundingBox();
    expect([escudo?.width, escudo?.height]).toEqual([64, 85]);
    expect(await css(footer.locator('.es-footer__wordmark'), 'font-weight')).toBe('700');
    const legal = footer.locator('.es-footer__legal');
    expect(await css(legal, 'font-size')).toBe('14px');
    expect(await css(legal, 'color')).toBe('rgb(75, 85, 99)'); // color.text.secondary
  });

  test('site footer: no government lockup; disclaimer with author, About and GitHub links', async ({ page }) => {
    await page.goto(PAGES[0]);
    const footer = page.locator('body > footer.es-footer');
    await expect(footer.locator('.es-footer__lockup, .es-footer__escudo, .es-footer__wordmark')).toHaveCount(0);
    const legal = footer.locator('.es-footer__legal');
    await expect(legal).toContainText('No es un sitio oficial');
    await expect(legal.getByRole('link', { name: '@pabloelisseo' })).toHaveAttribute('href', 'https://github.com/pabloelisseo');
    await expect(footer.getByRole('link', { name: 'Acerca de este proyecto' })).toHaveAttribute('href', '/acerca-de/');
    await expect(footer.getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute('href', 'https://github.com/pabloelisseo');
  });
});
