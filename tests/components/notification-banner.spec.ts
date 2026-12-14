import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/banner-de-notificacion/', '/en/components/notification-banner/', '/ca/components/baner-de-notificacio/'];
const box = async (l: import('@playwright/test').Locator) => (await l.boundingBox())!;

test.describe('Notification banner', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('matches Penpot: 4px accent frame, title and body spacing', async ({ page }) => {
    await page.goto(PAGES[0]);
    const info = page.locator('.example .es-notification-banner').first();
    const success = page.locator('.example .es-notification-banner--success');
    const s = await info.evaluate((n) => {
      const c = getComputedStyle(n);
      const t = getComputedStyle(n.querySelector('.es-notification-banner__title')!);
      const b = getComputedStyle(n.querySelector('.es-notification-banner__content')!);
      return { bw: c.borderTopWidth, bc: c.borderTopColor, bg: c.backgroundColor, tc: t.color, ts: t.fontSize, tw: t.fontWeight, cbg: b.backgroundColor };
    });
    expect(s).toEqual({ bw: '4px', bc: 'rgb(26, 75, 140)', bg: 'rgb(26, 75, 140)', tc: 'rgb(255, 255, 255)', ts: '16px', tw: '700', cbg: 'rgb(255, 255, 255)' });
    expect(await success.evaluate((n) => getComputedStyle(n).borderTopColor)).toBe('rgb(29, 107, 58)');

    // Positions measured from the outer edge, as in Penpot (inner stroke).
    const outer = await box(success);
    const title = await box(success.locator('.es-notification-banner__title'));
    const content = await box(success.locator('.es-notification-banner__content'));
    const heading = await box(success.locator('.es-notification-banner__heading'));
    const text = await box(success.locator('.es-notification-banner__content p'));
    expect(title.x - outer.x).toBe(20);
    expect(title.y - outer.y).toBe(8);
    expect(content.y - outer.y).toBe(40);
    expect(heading.x - outer.x).toBe(20);
    expect(heading.y - content.y).toBe(20);
    expect(text.y - (heading.y + heading.height)).toBe(8);
    expect(outer.y + outer.height - (text.y + text.height)).toBe(20);
    const h = await success.locator('.es-notification-banner__heading').evaluate((n) => [getComputedStyle(n).fontSize, getComputedStyle(n).fontWeight, getComputedStyle(n).lineHeight]);
    expect(h).toEqual(['20px', '700', '28px']);
  });

  test('roles: Info is a named region, Success is an alert', async ({ page }) => {
    await page.goto(PAGES[0]);
    await expect(page.getByRole('region', { name: 'Importante' })).toBeVisible();
    await expect(page.getByRole('alert', { name: 'Correcto' })).toBeVisible();
  });

  test('Success gets focus on load; opt-out and Info do not', async ({ page }) => {
    await page.goto(PAGES[1]);
    await page.evaluate(() => customElements.whenDefined('es-notification-banner'));
    // The docs example opts out, so nothing on the page took focus.
    await expect(page.locator('.example es-notification-banner')).toHaveCount(2);
    expect(await page.evaluate(() => document.activeElement?.tagName)).not.toBe('ES-NOTIFICATION-BANNER');

    // Same markup without the opt-out, as a service page would have it.
    await page.evaluate(() => {
      const el = document.querySelector('.example .es-notification-banner--success')!.cloneNode(true) as HTMLElement;
      el.removeAttribute('data-disable-auto-focus');
      el.id = 'injected';
      el.querySelector('h2')!.id = 'injected-title';
      el.setAttribute('aria-labelledby', 'injected-title');
      document.querySelector('main')!.prepend(el);
    });
    const injected = page.locator('#injected');
    await expect(injected).toBeFocused();
    await expect(injected).toHaveAttribute('tabindex', '-1');
    const ring = await injected.evaluate((n) => [getComputedStyle(n).outlineWidth, getComputedStyle(n).outlineColor, getComputedStyle(n).boxShadow]);
    expect(ring).toEqual(['3px', 'rgb(17, 24, 39)', 'rgb(255, 255, 255) 0px 0px 0px 2px']);

    // Not a tab stop once focus leaves.
    await page.keyboard.press('Tab');
    await expect(injected).not.toHaveAttribute('tabindex');

    // An info banner never takes focus.
    await page.evaluate(() => {
      const el = document.querySelector('.example .es-notification-banner:not(.es-notification-banner--success)')!.cloneNode(true) as HTMLElement;
      el.id = 'injected-info';
      el.querySelector('h2')!.id = 'injected-info-title';
      el.setAttribute('aria-labelledby', 'injected-info-title');
      document.querySelector('main')!.prepend(el);
    });
    await expect(page.locator('#injected-info')).not.toBeFocused();
  });
});
