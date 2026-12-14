import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/lista-desplegable/', '/en/components/select/', '/ca/components/llista-desplegable/'];
const INK = 'rgb(17, 24, 39)';
const RED = 'rgb(173, 25, 27)';

test.describe('Select', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot "Select / Default": native select, 48px, ≥280px, 2px ink border, chevron 12px from the right', async ({ page }) => {
    await page.goto(PAGES[0]);
    const el = page.locator('#select-province');
    expect(await el.evaluate((n) => n.tagName)).toBe('SELECT');
    const s = await el.evaluate((n) => {
      const c = getComputedStyle(n);
      const r = n.getBoundingClientRect();
      return { h: r.height, wide: r.width >= 280, bw: c.borderTopWidth, bc: c.borderTopColor, radius: c.borderTopLeftRadius,
        pl: c.paddingLeft, pr: c.paddingRight, bg: c.backgroundColor, color: c.color, fs: c.fontSize,
        chevron: c.backgroundImage.split('linear-gradient').length - 1, size: c.backgroundSize, pos: c.backgroundPosition };
    });
    expect(s).toEqual({ h: 48, wide: true, bw: '2px', bc: INK, radius: '0px', pl: '10px',
      pr: '36px', // 12px edge + 14px chevron + 12px gap − 2px border
      bg: 'rgb(255, 255, 255)', color: INK, fs: '16px', chevron: 2, size: '7px 7px',
      pos: 'calc(100% - 17px) 50%, calc(100% - 10px) 50%' });
  });

  test('focus: 3px ink ring outside the border', async ({ page }) => {
    await page.goto(PAGES[0]);
    const el = page.locator('#select-province');
    await el.focus();
    expect(await el.evaluate((n) => { const c = getComputedStyle(n); return [c.outlineWidth, c.outlineStyle, c.outlineColor, c.outlineOffset]; }))
      .toEqual(['3px', 'solid', INK, '0px']);
  });

  test('error: red border, red accent bar, "Error:" message above the select and linked to it', async ({ page }) => {
    await page.goto(PAGES[0]);
    const el = page.locator('#select-province-err');
    expect(await el.evaluate((n) => getComputedStyle(n).borderTopColor)).toBe(RED);
    expect(await el.evaluate((n) => getComputedStyle(n.parentElement!).borderLeftColor)).toBe(RED);
    const msg = page.locator('#select-province-err-error');
    await expect(msg).toHaveText(/^Error: /);
    await expect(el).toHaveAttribute('aria-describedby', 'select-province-err-error');
    const [m, s] = await Promise.all([msg.boundingBox(), el.boundingBox()]);
    expect(Math.round(s!.y - (m!.y + m!.height))).toBe(8);
  });

  test('forced colours: native arrow comes back', async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active' });
    await page.goto(PAGES[0]);
    expect(await page.locator('#select-province').evaluate((n) => getComputedStyle(n).appearance)).toBe('auto');
  });

  test('clicking the label focuses the select', async ({ page }) => {
    await page.goto(PAGES[1]);
    await page.locator('label[for="select-province"]').click();
    await expect(page.locator('#select-province')).toBeFocused();
  });

  // Reach the select by keyboard, not by clicking its label: on Linux and Windows a label click
  // also opens the native picker, and the next Tab then only closes it.
  test('keyboard: Tab reaches it and the value can be chosen natively', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard test');
    await page.goto(PAGES[1]);
    const el = page.locator('#select-province');
    const copy = page.locator('.example__copy').first();
    await copy.focus();
    await page.keyboard.press('Shift+Tab');
    await expect(el).toBeFocused();
    await el.selectOption('28');
    await expect(el).toHaveValue('28');
    await page.keyboard.press('Tab');
    await expect(copy).toBeFocused();
  });
});
