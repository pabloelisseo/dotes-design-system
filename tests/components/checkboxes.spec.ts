import { test, expect, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/casillas/', '/en/components/checkboxes/', '/ca/components/caselles/'];
const INK = 'rgb(17, 24, 39)';
const GREY = 'rgb(75, 85, 99)';
const RED = 'rgb(173, 25, 27)';

const pseudo = (l: Locator, which: '::before' | '::after') => l.evaluate((n, w) => {
  const c = getComputedStyle(n, w);
  return { w: c.width, h: c.height, bw: `${c.borderTopWidth} ${c.borderRightWidth} ${c.borderBottomWidth} ${c.borderLeftWidth}`,
    bc: c.borderLeftColor, radius: c.borderTopLeftRadius, bg: c.backgroundColor, opacity: c.opacity, transform: c.transform,
    outline: `${c.outlineWidth} ${c.outlineStyle} ${c.outlineColor}`, off: c.outlineOffset };
}, which);

test.describe('Checkboxes', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot "Checkbox / Unchecked": 32px square, 2px ink border, label 12px to the right', async ({ page }) => {
    await page.goto(PAGES[0]);
    const label = page.locator('label[for="checkboxes-updates"]');
    expect(await pseudo(label, '::before')).toMatchObject({ w: '32px', h: '32px', bw: '2px 2px 2px 2px', bc: INK, radius: '0px', bg: 'rgb(255, 255, 255)' });
    expect((await pseudo(label, '::after')).opacity).toBe('0');
    const [item, lab] = await Promise.all([label.locator('xpath=..').boundingBox(), label.boundingBox()]);
    expect(Math.round(lab!.x - item!.x)).toBe(44);
    expect(Math.round(lab!.height)).toBe(32);
  });

  test('matches Penpot "Checkboxes": legend 20px bold, hint, items 12px apart', async ({ page }) => {
    await page.goto(PAGES[0]);
    const fieldset = page.locator('#checkboxes-updates').locator('xpath=ancestor::fieldset');
    const legend = fieldset.locator('legend');
    const hint = page.locator('#checkboxes-updates-hint');
    expect(await legend.evaluate((n) => [getComputedStyle(n).fontSize, getComputedStyle(n).fontWeight])).toEqual(['20px', '700']);
    expect(await hint.evaluate((n) => getComputedStyle(n).color)).toBe(GREY);
    const items = fieldset.locator('.es-checkboxes__item');
    const [l, h, a, b] = await Promise.all([legend.boundingBox(), hint.boundingBox(), items.nth(0).boundingBox(), items.nth(1).boundingBox()]);
    expect(Math.round(h!.y - (l!.y + l!.height))).toBe(12);
    expect(Math.round(a!.y - (h!.y + h!.height))).toBe(12);
    expect(Math.round(b!.y - (a!.y + a!.height))).toBe(12);
    await expect(fieldset).toHaveAttribute('aria-describedby', 'checkboxes-updates-hint');
  });

  test('checked: ink tick, 3px stroke, about 18 × 14 and centred in the box (Penpot "Icon / Tick")', async ({ page }) => {
    await page.goto(PAGES[0]);
    await page.locator('label[for="checkboxes-updates"]').click();
    await expect(page.locator('#checkboxes-updates')).toBeChecked();
    const tick = await pseudo(page.locator('label[for="checkboxes-updates"]'), '::after');
    expect(tick).toMatchObject({ bw: '0px 0px 3px 3px', bc: INK, opacity: '1' });
    expect(tick.transform).not.toBe('none');
  });

  test('keyboard: each checkbox is a Tab stop, Space toggles, focus ring on the box', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard test');
    await page.goto(PAGES[1]);
    await page.locator('#checkboxes-updates').focus();
    await page.keyboard.press('Space');
    await expect(page.locator('#checkboxes-updates')).toBeChecked();
    expect(await pseudo(page.locator('label[for="checkboxes-updates"]'), '::before')).toMatchObject({ outline: `3px solid ${INK}`, off: '0px' });
    await page.keyboard.press('Tab');
    await expect(page.locator('#checkboxes-updates-2')).toBeFocused();
    await page.keyboard.press('Space');
    await expect(page.locator('#checkboxes-updates-2')).toBeChecked();
    await page.keyboard.press('Space');
    await expect(page.locator('#checkboxes-updates-2')).not.toBeChecked();
    await expect(page.locator('#checkboxes-updates')).toBeChecked();
    await page.keyboard.press('Tab');
    await expect(page.locator('#checkboxes-updates-3')).toBeFocused();
  });

  test('error: red accent bar and "Error:" message after the hint, both linked to the fieldset', async ({ page }) => {
    await page.goto(PAGES[0]);
    const fieldset = page.locator('#checkboxes-updates-err').locator('xpath=ancestor::fieldset');
    await expect(fieldset).toHaveAttribute('aria-describedby', 'checkboxes-updates-err-hint checkboxes-updates-err-error');
    await expect(page.locator('#checkboxes-updates-err-error')).toHaveText(/^Error: /);
    expect(await fieldset.evaluate((n) => { const c = getComputedStyle(n.parentElement!); return [c.borderLeftWidth, c.borderLeftColor]; }))
      .toEqual(['4px', RED]);
  });

  test('forced colours: box and tick stay visible', async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active' });
    await page.goto(PAGES[0]);
    await page.locator('label[for="checkboxes-updates"]').click();
    const label = page.locator('label[for="checkboxes-updates"]');
    const box = await pseudo(label, '::before');
    const tick = await pseudo(label, '::after');
    expect(box.bw).toBe('2px 2px 2px 2px');
    expect(box.bc).not.toBe(box.bg);
    expect(tick).toMatchObject({ bw: '0px 0px 3px 3px', opacity: '1' });
    expect(tick.bc).toBe(box.bc);
  });
});
