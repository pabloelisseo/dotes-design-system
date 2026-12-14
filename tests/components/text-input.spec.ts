import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/campo-de-texto/', '/en/components/text-input/', '/ca/components/camp-de-text/'];
const INK = 'rgb(17, 24, 39)';     // color.text.primary / color.border.input / color.focus.ring
const GREY = 'rgb(75, 85, 99)';    // color.text.secondary
const RED = 'rgb(173, 25, 27)';    // color.feedback.error

test.describe('Text input', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot "Text input / Default": 48px, 2px ink border, 12px inset, white, square', async ({ page }) => {
    await page.goto(PAGES[0]);
    const s = await page.locator('#text-input-phone').evaluate((n) => {
      const c = getComputedStyle(n);
      const r = n.getBoundingClientRect();
      return { h: r.height, bw: c.borderTopWidth, bc: c.borderTopColor, bs: c.borderTopStyle, p: c.padding, radius: c.borderTopLeftRadius,
        bg: c.backgroundColor, color: c.color, fs: c.fontSize, fw: c.fontWeight, lh: c.lineHeight };
    });
    expect(s).toEqual({ h: 48, bw: '2px', bc: INK, bs: 'solid', p: '10px', radius: '0px', bg: 'rgb(255, 255, 255)', color: INK,
      fs: '16px', fw: '400', lh: '24px' });
  });

  test('label, hint and field are stacked 8px apart, with Penpot type styles', async ({ page }) => {
    await page.goto(PAGES[0]);
    const label = page.locator('label[for="text-input-phone"]');
    const hint = page.locator('#text-input-phone-hint');
    const input = page.locator('#text-input-phone');
    const [l, h, i] = await Promise.all([label.boundingBox(), hint.boundingBox(), input.boundingBox()]);
    expect(Math.round(h!.y - (l!.y + l!.height))).toBe(8);
    expect(Math.round(i!.y - (h!.y + h!.height))).toBe(8);
    expect(await label.evaluate((n) => [getComputedStyle(n).fontWeight, getComputedStyle(n).color])).toEqual(['700', INK]);
    expect(await hint.evaluate((n) => [getComputedStyle(n).fontWeight, getComputedStyle(n).color])).toEqual(['400', GREY]);
    await expect(input).toHaveAttribute('aria-describedby', 'text-input-phone-hint');
  });

  test('focus: 3px ink ring outside the 2px border (Penpot "Focus")', async ({ page }) => {
    await page.goto(PAGES[0]);
    const input = page.locator('#text-input-phone');
    await input.focus();
    const s = await input.evaluate((n) => {
      const c = getComputedStyle(n);
      return { ow: c.outlineWidth, os: c.outlineStyle, oc: c.outlineColor, off: c.outlineOffset, bw: c.borderTopWidth, bc: c.borderTopColor };
    });
    expect(s).toEqual({ ow: '3px', os: 'solid', oc: INK, off: '0px', bw: '2px', bc: INK });
  });

  test('error: red border, red 4px accent 16px from content, "Error:" message linked to the field', async ({ page }) => {
    await page.goto(PAGES[0]);
    const input = page.locator('#text-input-phone-err');
    const group = input.locator('xpath=..');
    expect(await input.evaluate((n) => getComputedStyle(n).borderTopColor)).toBe(RED);
    expect(await group.evaluate((n) => { const c = getComputedStyle(n); return [c.borderLeftWidth, c.borderLeftColor, c.paddingLeft]; }))
      .toEqual(['4px', RED, '16px']);
    const msg = page.locator('#text-input-phone-err-error');
    await expect(msg).toHaveText(/^Error: /);
    expect(await msg.evaluate((n) => [getComputedStyle(n).color, getComputedStyle(n).fontWeight])).toEqual([RED, '700']);
    await expect(input).toHaveAttribute('aria-describedby', 'text-input-phone-err-hint text-input-phone-err-error');
    // Penpot: hint → error → control, 8px apart.
    const [m, i] = await Promise.all([msg.boundingBox(), input.boundingBox()]);
    expect(Math.round(i!.y - (m!.y + m!.height))).toBe(8);
  });

  test('width modifiers narrow the field', async ({ page }) => {
    await page.goto(PAGES[0]);
    const full = (await page.locator('#text-input-postcode').evaluate((n) => n.parentElement!.getBoundingClientRect().width));
    const w5 = (await page.locator('#text-input-postcode').boundingBox())!.width;
    expect(w5).toBeLessThan(full / 3);
  });

  test('keyboard: clicking the label focuses the field, Tab reaches it, typing works', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard test');
    await page.goto(PAGES[1]);
    await page.locator('label[for="text-input-phone"]').click();
    await expect(page.locator('#text-input-phone')).toBeFocused();
    await page.keyboard.type('612345678');
    await expect(page.locator('#text-input-phone')).toHaveValue('612345678');
    await page.keyboard.press('Tab');
    // Next stop is the example's "copy code" button, not something hidden.
    await expect(page.locator(':focus')).toHaveClass(/example__copy/);
  });
});
