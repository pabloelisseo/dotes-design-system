import { test, expect, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/botones-de-opcion/', '/en/components/radios/', '/ca/components/botons-d-opcio/'];
const INK = 'rgb(17, 24, 39)';
const RED = 'rgb(173, 25, 27)';

const pseudo = (l: Locator, which: '::before' | '::after') => l.evaluate((n, w) => {
  const c = getComputedStyle(n, w);
  return { w: c.width, h: c.height, bw: c.borderTopWidth, bc: c.borderTopColor, radius: c.borderTopLeftRadius, bg: c.backgroundColor,
    opacity: c.opacity, outline: `${c.outlineWidth} ${c.outlineStyle} ${c.outlineColor}`, off: c.outlineOffset, top: c.top, left: c.left };
}, which);

test.describe('Radios', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot "Radio / Unselected": 32px circle, 2px ink border, label 12px to the right', async ({ page }) => {
    await page.goto(PAGES[0]);
    const label = page.locator('label[for="radios-channel"]');
    const before = await pseudo(label, '::before');
    expect(before).toMatchObject({ w: '32px', h: '32px', bw: '2px', bc: INK, radius: '50%', bg: 'rgb(255, 255, 255)', top: '0px', left: '0px' });
    expect((await pseudo(label, '::after')).opacity).toBe('0');
    // Label text starts 44px from the item (32 + 12) and is vertically centred on the 32px circle.
    const [item, lab] = await Promise.all([label.locator('xpath=..').boundingBox(), label.boundingBox()]);
    expect(Math.round(lab!.x - item!.x)).toBe(44);
    expect(Math.round(lab!.height)).toBe(32);
    expect(await label.evaluate((n) => [getComputedStyle(n).fontSize, getComputedStyle(n).fontWeight, getComputedStyle(n).color])).toEqual(['16px', '400', INK]);
  });

  test('matches Penpot "Radios": legend 20px bold, 12px between legend and items', async ({ page }) => {
    await page.goto(PAGES[0]);
    const fieldset = page.locator('#radios-channel').locator('xpath=ancestor::fieldset');
    const legend = fieldset.locator('legend');
    expect(await legend.evaluate((n) => { const c = getComputedStyle(n); return [c.fontSize, c.fontWeight, c.lineHeight, c.color]; }))
      .toEqual(['20px', '700', '28px', INK]);
    const items = fieldset.locator('.es-radios__item');
    const [l, a, b] = await Promise.all([legend.boundingBox(), items.nth(0).boundingBox(), items.nth(1).boundingBox()]);
    expect(Math.round(a!.y - (l!.y + l!.height))).toBe(12);
    expect(Math.round(b!.y - (a!.y + a!.height))).toBe(12);
  });

  test('selected: 16px ink dot centred in the circle (Penpot "Radio / Selected")', async ({ page }) => {
    await page.goto(PAGES[0]);
    await page.locator('label[for="radios-channel"]').click();
    await expect(page.locator('#radios-channel')).toBeChecked();
    const after = await pseudo(page.locator('label[for="radios-channel"]'), '::after');
    expect(after).toMatchObject({ bw: '8px', bc: INK, opacity: '1', top: '8px', left: '8px' });
  });

  test('hit area: the native input covers the circle with at least 44px', async ({ page }) => {
    await page.goto(PAGES[0]);
    const box = (await page.locator('#radios-channel').boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
  });

  test('keyboard: one Tab stop, arrows move and select, focus ring on the circle', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard test');
    await page.goto(PAGES[1]);
    await page.locator('.example__copy').first().focus(); // start just after the first example
    await page.keyboard.press('Shift+Tab');
    // Nothing selected: Shift+Tab enters the group on its last option.
    await expect(page.locator('#radios-channel-3')).toBeFocused();
    await page.keyboard.press('ArrowUp');
    await expect(page.locator('#radios-channel-2')).toBeFocused();
    await expect(page.locator('#radios-channel-2')).toBeChecked();
    await page.keyboard.press('ArrowUp');
    await expect(page.locator('#radios-channel')).toBeChecked();
    await expect(page.locator('#radios-channel-2')).not.toBeChecked();
    const ring = await pseudo(page.locator('label[for="radios-channel"]'), '::before');
    expect(ring).toMatchObject({ outline: `3px solid ${INK}`, off: '0px', bw: '2px' });
    // The whole group is one Tab stop.
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus')).toHaveClass(/example__copy/);
  });

  test('error: red accent bar and "Error:" message linked to the fieldset', async ({ page }) => {
    await page.goto(PAGES[0]);
    const fieldset = page.locator('#radios-channel-err').locator('xpath=ancestor::fieldset');
    await expect(fieldset).toHaveAttribute('aria-describedby', 'radios-channel-err-error');
    await expect(page.locator('#radios-channel-err-error')).toHaveText(/^Error: /);
    expect(await fieldset.evaluate((n) => { const c = getComputedStyle(n.parentElement!); return [c.borderLeftWidth, c.borderLeftColor]; }))
      .toEqual(['4px', RED]);
  });

  test('forced colours: circle, dot and focus ring stay visible', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard test');
    await page.emulateMedia({ forcedColors: 'active' });
    await page.goto(PAGES[0]);
    await page.locator('#radios-channel').focus();
    await page.keyboard.press('Space');
    const label = page.locator('label[for="radios-channel"]');
    const before = await pseudo(label, '::before');
    const after = await pseudo(label, '::after');
    expect(before.bw).toBe('2px');
    expect(before.bc).not.toBe('rgba(0, 0, 0, 0)');
    expect(before.bc).not.toBe(before.bg);
    expect(after).toMatchObject({ bw: '8px', opacity: '1' });
    expect(after.bc).toBe(before.bc);
    expect(before.outline).toMatch(/^3px solid /);
  });
});
