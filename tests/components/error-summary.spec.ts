import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/resumen-de-errores/', '/en/components/error-summary/', '/ca/components/resum-d-errors/'];
const INK = 'rgb(17, 24, 39)';
const RED = 'rgb(173, 25, 27)';

test.describe('Error summary', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot: 4px red border, content 24px in, 24px bold title, red bold underlined links 8px apart, 640px max', async ({ page }) => {
    await page.goto(PAGES[0]);
    const box = page.locator('.example es-error-summary').first();
    const s = await box.evaluate((n) => {
      const c = getComputedStyle(n);
      return { bw: c.borderTopWidth, bc: c.borderTopColor, max: c.maxWidth, display: c.display };
    });
    expect(s).toEqual({ bw: '4px', bc: RED, max: '640px', display: 'block' });
    const title = box.locator('.es-error-summary__title');
    const [b, t] = await Promise.all([box.boundingBox(), title.boundingBox()]);
    expect(Math.round(t!.x - b!.x)).toBe(24);
    expect(Math.round(t!.y - b!.y)).toBe(24);
    expect(await title.evaluate((n) => { const c = getComputedStyle(n); return [c.fontSize, c.fontWeight, c.color, c.marginBottom]; }))
      .toEqual(['24px', '700', INK, '16px']);
    const links = box.locator('a');
    expect(await links.first().evaluate((n) => { const c = getComputedStyle(n); return [c.color, c.fontWeight, c.textDecorationLine]; }))
      .toEqual([RED, '700', 'underline']);
    const [l1, l2] = await Promise.all([links.nth(0).locator('xpath=..').boundingBox(), links.nth(1).locator('xpath=..').boundingBox()]);
    expect(Math.round(l2!.y - (l1!.y + l1!.height))).toBe(8);
  });

  test('every link points to a field that exists, and the message text matches', async ({ page }) => {
    await page.goto(PAGES[1]);
    const links = page.locator('.example es-error-summary a');
    for (let i = 0; i < await links.count(); i++) {
      const href = (await links.nth(i).getAttribute('href'))!;
      const field = page.locator(href);
      await expect(field).toHaveCount(1);
      const describedBy = (await field.getAttribute('aria-describedby'))!.split(' ');
      const errorId = describedBy.find((id) => id.endsWith('-error'))!;
      await expect(page.locator(`#${errorId}`)).toHaveText(`Error: ${await links.nth(i).innerText()}`);
    }
  });

  test('gets focus on page load (JS enhancement), with a 3px focus ring', async ({ page }) => {
    await page.goto(PAGES[0]);
    // The documentation example opts out with data-autofocus="false".
    await expect(page.locator('.example es-error-summary')).not.toBeFocused();
    // A summary rendered with the page (as a service would) takes focus as soon as it connects.
    await page.evaluate(() => {
      const el = document.createElement('es-error-summary');
      el.className = 'es-error-summary';
      el.id = 'injected-summary';
      el.innerHTML = '<div role="alert"><h2 class="es-error-summary__title">Hay un problema</h2><ul class="es-error-summary__list"><li><a href="#error-summary-phone">x</a></li></ul></div>';
      document.querySelector('main')!.prepend(el);
    });
    const injected = page.locator('#injected-summary');
    await expect(injected).toBeFocused();
    await expect(injected).toHaveAttribute('tabindex', '-1');
    expect(await injected.evaluate((n) => { const c = getComputedStyle(n); return [c.outlineWidth, c.outlineStyle, c.outlineColor]; }))
      .toEqual(['3px', 'solid', INK]);
    // Leaving it removes the ring.
    await page.locator('#error-summary-phone').focus();
    expect(await injected.evaluate((n) => getComputedStyle(n).outlineStyle)).toBe('none');
  });

  test('clicking a link focuses the field and scrolls its label into view', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 500 });
    await page.goto(PAGES[0]);
    await page.locator('.example es-error-summary a[href="#error-summary-province"]').click();
    const field = page.locator('#error-summary-province');
    await expect(field).toBeFocused();
    const label = await page.locator('label[for="error-summary-province"]').evaluate((n) => n.getBoundingClientRect().top);
    expect(label).toBeGreaterThanOrEqual(0);
    expect(label).toBeLessThan(40); // label at the top, not hidden above the fold
  });

  test('keyboard: links are reachable with Tab and Enter moves focus to the field', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard test');
    await page.goto(PAGES[1]);
    await page.locator('.example es-error-summary').focus();
    await page.keyboard.press('Tab');
    await expect(page.locator('.example es-error-summary a').first()).toBeFocused();
    // Yellow focus, like every link.
    expect(await page.locator(':focus').evaluate((n) => getComputedStyle(n).backgroundColor)).toBe('rgb(255, 221, 0)');
    await page.keyboard.press('Enter');
    await expect(page.locator('#error-summary-phone')).toBeFocused();
  });
});
