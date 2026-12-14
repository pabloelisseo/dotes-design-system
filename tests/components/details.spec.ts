import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/detalles/', '/en/components/details/', '/ca/components/detalls/'];
const before = (page: Page) => page.locator('.example .es-details__summary').evaluate((n) => {
  const c = getComputedStyle(n, '::before');
  return { t: c.borderTopWidth, r: c.borderRightWidth, b: c.borderBottomWidth, l: c.borderLeftWidth, mr: c.marginRight, color: c.borderLeftColor === 'rgba(0, 0, 0, 0)' ? c.borderTopColor : c.borderLeftColor };
});

test.describe('Details', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot: link-coloured summary, 10×12 / 12×10 triangle, inset panel', async ({ page }) => {
    await page.goto(PAGES[0]);
    const details = page.locator('.example .es-details');
    const summary = details.locator('.es-details__summary');
    const text = details.locator('.es-details__summary-text');
    const s = await text.evaluate((n) => [getComputedStyle(n).color, getComputedStyle(n).textDecorationLine, getComputedStyle(n).fontSize]);
    expect(s).toEqual(['rgb(26, 75, 140)', 'underline', '16px']);

    // Closed: pointing right, 10 wide × 12 high (+2px so the text never moves).
    expect(await before(page)).toEqual({ t: '6px', r: '0px', b: '6px', l: '10px', mr: '2px', color: 'rgb(26, 75, 140)' });
    const sb = (await summary.boundingBox())!;
    const closedX = (await text.boundingBox())!.x;
    expect(closedX - sb.x).toBe(20);
    await expect(details.locator('.es-details__text')).toBeHidden();

    await summary.click();
    await page.mouse.move(0, 0); // leave hover state
    await expect(details).toHaveAttribute('open', '');
    // Open: pointing down, 12 wide × 10 high.
    expect(await before(page)).toEqual({ t: '10px', r: '6px', b: '0px', l: '6px', mr: '0px', color: 'rgb(26, 75, 140)' });
    expect((await text.boundingBox())!.x).toBe(closedX);

    const panel = details.locator('.es-details__text');
    const p = await panel.evaluate((n) => {
      const c = getComputedStyle(n);
      return { bl: c.borderLeftWidth, blc: c.borderLeftColor, pl: c.paddingLeft, pt: c.paddingTop, pb: c.paddingBottom, color: c.color };
    });
    expect(p).toEqual({ bl: '4px', blc: 'rgb(209, 213, 219)', pl: '16px', pt: '8px', pb: '8px', color: 'rgb(17, 24, 39)' });
    const [sb2, pb] = [(await summary.boundingBox())!, (await panel.boundingBox())!];
    expect(Math.round(pb.y - (sb2.y + sb2.height))).toBe(12);
  });

  test('keyboard: Enter and Space toggle it, focus shows the yellow highlight', async ({ page }) => {
    await page.goto(PAGES[1]);
    const details = page.locator('.example .es-details');
    const summary = details.locator('.es-details__summary');
    await summary.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(summary).toBeFocused();
    const f = await summary.evaluate((n) => [getComputedStyle(n).backgroundColor, getComputedStyle(n).color]);
    expect(f).toEqual(['rgb(255, 221, 0)', 'rgb(17, 24, 39)']);

    await page.keyboard.press('Enter');
    await expect(details).toHaveAttribute('open', '');
    await page.keyboard.press('Space');
    await expect(details).not.toHaveAttribute('open');
  });
});
