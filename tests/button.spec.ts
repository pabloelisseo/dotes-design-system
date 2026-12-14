import { test, expect, type Locator } from '@playwright/test';

const style = (el: Locator, prop: string) =>
  el.evaluate((node, p) => getComputedStyle(node).getPropertyValue(p), prop);

test.describe('Button matches the Penpot component', () => {
  test.beforeEach(async ({ page }) => page.goto('/componentes/boton/'));

  test('sizes: 48px tall, Start 62px', async ({ page }) => {
    for (const id of ['primary', 'secondary', 'warning', 'inverse']) {
      const box = await page.locator(`#${id}-code`).locator('xpath=ancestor::figure').locator('.es-button').first().boundingBox();
      expect(box?.height, id).toBe(48);
    }
    const start = await page.locator('.example .es-button--start').boundingBox();
    expect(start?.height).toBe(62);
  });

  test('colours come from the tokens', async ({ page }) => {
    const primary = page.locator('.example .es-button').first();
    expect(await style(primary, 'background-color')).toBe('rgb(26, 75, 140)'); // #1A4B8C
    expect(await style(primary, 'color')).toBe('rgb(255, 255, 255)');
    expect(await style(primary, 'border-radius')).toBe('0px');
    expect(await style(primary, 'font-weight')).toBe('600');
    const warning = page.locator('.example .es-button--warning').first();
    expect(await style(warning, 'background-color')).toBe('rgb(173, 25, 27)'); // #AD191B
  });

  test('hover darkens the background', async ({ page, isMobile }) => {
    test.skip(isMobile, 'no hover on touch');
    const primary = page.locator('.example .es-button').first();
    await primary.hover();
    expect(await style(primary, 'background-color')).toBe('rgb(18, 58, 110)'); // #123A6E
  });
});

test.describe('Button keyboard and focus', () => {
  test.skip(({ isMobile }) => isMobile, 'keyboard tests run on desktop');

  test('Tab reaches the button and shows a 3px dark ring with a white gap', async ({ page }) => {
    await page.goto('/componentes/boton/');
    const primary = page.locator('.example .es-button').first();
    // Focus the element before it, then Tab, so :focus-visible applies as for a keyboard user.
    await page.locator('main h1').evaluate((h) => { h.setAttribute('tabindex', '-1'); (h as HTMLElement).focus(); });
    await page.keyboard.press('Tab');
    await expect(primary).toBeFocused();
    expect(await style(primary, 'outline-width')).toBe('3px');
    expect(await style(primary, 'outline-color')).toBe('rgb(17, 24, 39)'); // #111827
    expect(await style(primary, 'border-top-color')).toBe('rgb(255, 255, 255)');
  });

  test('on a dark surface the ring turns yellow', async ({ page }) => {
    await page.goto('/componentes/boton/');
    const inverse = page.locator('.es-surface-inverse .es-button--inverse');
    await inverse.evaluate((b) => b.previousElementSibling); // noop: keep locator warm
    await page.locator('#start-code').evaluate((c) => { c.closest('figure')!.querySelector('pre')!.focus(); });
    // Tab forward until the inverse button has focus.
    for (let i = 0; i < 5 && !(await inverse.evaluate((b) => b === document.activeElement)); i++) await page.keyboard.press('Tab');
    await expect(inverse).toBeFocused();
    expect(await style(inverse, 'outline-color')).toBe('rgb(255, 221, 0)'); // #FFDD00
    expect(await style(inverse, 'border-top-color')).toBe('rgb(29, 47, 83)'); // #1D2F53
  });

  test('mouse click does not show the focus ring', async ({ page }) => {
    await page.goto('/componentes/boton/');
    const primary = page.locator('.example .es-button').first();
    await primary.click();
    expect(await style(primary, 'outline-style')).toBe('none');
  });

  test('Enter and Space activate a native button', async ({ page }) => {
    await page.goto('/componentes/boton/');
    const btn = page.locator('.example .es-button--secondary').first();
    await btn.evaluate((b) => { (window as any).clicks = 0; b.addEventListener('click', () => (window as any).clicks++); });
    await btn.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    expect(await page.evaluate(() => (window as any).clicks)).toBe(2);
  });
});
