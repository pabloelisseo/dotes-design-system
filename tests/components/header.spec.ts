import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/cabecera/', '/en/components/header/', '/ca/components/capcalera/'];
const css = (el: Locator, prop: string) => el.evaluate((n, p) => getComputedStyle(n).getPropertyValue(p), prop);
const keyboardFocus = async (page: Page, el: Locator) => { await page.keyboard.press('Shift'); await el.focus(); };

test.describe('Header', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot: lockup, flag, service name and 4px blue accent', async ({ page }) => {
    await page.goto(PAGES[0]);
    const header = page.locator('body > header > .es-header');
    expect(await css(header, 'border-bottom-width')).toBe('4px');
    expect(await css(header, 'border-bottom-color')).toBe('rgb(26, 75, 140)'); // color.action.primary.bg
    expect(await css(header, 'background-color')).toBe('rgb(255, 255, 255)');
    expect(await css(header.locator('.es-header__container'), 'padding-top')).toBe('20px');

    // The lockup only lives in the examples: the site's own header has no government identity.
    await expect(header.locator('.es-header__lockup, .es-header__flag')).toHaveCount(0);
    const example = page.locator('.example__preview .es-header').first();
    const escudo = await example.locator('.es-header__escudo').boundingBox();
    expect([escudo?.width, escudo?.height]).toEqual([64, 85]);

    const wordmark = example.locator('.es-header__wordmark');
    expect(await css(wordmark, 'font-size')).toBe('16px');
    expect(await css(wordmark, 'font-weight')).toBe('700');
    const w = await wordmark.boundingBox();
    expect(Math.round(w!.x - (escudo!.x + escudo!.width))).toBe(12); // lockup gap

    const service = header.locator('.es-header__service');
    expect(await css(service, 'font-size')).toBe('20px');
    expect(await css(service, 'font-weight')).toBe('700');
    expect(await css(service, 'color')).toBe('rgb(17, 24, 39)');
  });

  test('site header: own brand, "independent project" and an unofficial banner linking to About', async ({ page }) => {
    await page.goto(PAGES[1]);
    const header = page.locator('body > header');
    await expect(header.locator('.es-header__service')).toHaveText('.ES Design System');
    await expect(header.locator('.site-brand__note')).toHaveText('Independent project');
    const banner = header.locator('.es-phase-banner');
    await expect(banner.locator('.es-tag')).toHaveText('Unofficial');
    await expect(banner).toContainText('no connection to the Government of Spain');
    await expect(banner.getByRole('link', { name: 'Find out more' })).toHaveAttribute('href', '/en/about/');
  });

  test('flag separator: 4×48, red / yellow / red', async ({ page, isMobile }) => {
    test.skip(isMobile, 'the flag hides on narrow screens');
    await page.goto(PAGES[0]);
    const flag = page.locator('.example__preview .es-header__flag').first();
    const box = await flag.boundingBox();
    expect([box?.width, box?.height]).toEqual([4, 48]);
    const img = await css(flag, 'background-image');
    expect(img).toContain('rgb(173, 25, 27)'); // color.red.700
    expect(img).toContain('rgb(249, 188, 1)'); // color.yellow.flag
    const lockup = await page.locator('.example__preview .es-header__lockup').first().boundingBox();
    expect(Math.round(box!.x - (lockup!.x + lockup!.width))).toBe(24); // identity gap
  });

  test('language switcher links to the same page in each language', async ({ page }) => {
    await page.goto(PAGES[0]);
    const nav = page.locator('body > header nav.es-header__languages');
    const current = nav.locator('[aria-current="true"]');
    await expect(current).toHaveText('Español');
    expect(await css(current, 'font-weight')).toBe('700');
    const en = nav.getByRole('link', { name: 'English' });
    await expect(en).toHaveAttribute('href', '/en/components/header/');
    await expect(nav.getByRole('link', { name: 'Català' })).toHaveAttribute('href', '/ca/components/capcalera/');
    expect(await css(en, 'color')).toBe('rgb(26, 75, 140)');
    expect(await css(en, 'text-decoration-line')).toBe('underline');
    await en.click();
    await expect(page).toHaveURL(/\/en\/components\/header\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('identity link focus: yellow highlight', async ({ page }) => {
    await page.goto(PAGES[1]);
    const identity = page.locator('body > header .es-header__identity');
    await keyboardFocus(page, identity);
    expect(await css(identity, 'background-color')).toBe('rgb(255, 221, 0)');
    expect(await css(identity, 'box-shadow')).toContain('rgb(17, 24, 39) 0px 4px');
  });

  test('responsive: switcher beside the identity on wide screens, below it on narrow ones', async ({ page, isMobile }) => {
    await page.goto(PAGES[0]);
    const identity = await page.locator('body > header .es-header__identity').boundingBox();
    const nav = await page.locator('body > header .es-header__languages').boundingBox();
    if (isMobile) {
      expect(nav!.y).toBeGreaterThanOrEqual(identity!.y + identity!.height);
      await expect(page.locator('.example__preview .es-header__flag').first()).toBeHidden();
    } else {
      expect(nav!.x).toBeGreaterThan(identity!.x + identity!.width);
      expect(nav!.y).toBeLessThan(identity!.y + identity!.height);
    }
    // Nothing overflows sideways.
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('keyboard: Tab goes skip link → identity → language links', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard tests run on desktop');
    await page.goto(PAGES[2]);
    await page.keyboard.press('Tab');
    await expect(page.locator('body > .es-skip-link')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('body > header .es-header__identity')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('body > header .es-header__language-link').first()).toBeFocused();
  });
});
