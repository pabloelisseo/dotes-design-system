import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/componentes/campos-de-formulario/', '/en/components/form-fields/', '/ca/components/camps-de-formulari/'];
const INK = 'rgb(17, 24, 39)';
const GREY = 'rgb(75, 85, 99)';
const RED = 'rgb(173, 25, 27)';

test.describe('Form group', () => {
  for (const path of PAGES) {
    test(`axe: ${path}`, async ({ page }) => {
      await page.goto(path);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test('label, hint and error message match Penpot text styles', async ({ page }) => {
    await page.goto(PAGES[0]);
    const style = (sel: string) => page.locator(sel).evaluate((n) => {
      const c = getComputedStyle(n);
      return [c.fontSize, c.fontWeight, c.lineHeight, c.color];
    });
    expect(await style('label[for="form-group-name"]')).toEqual(['16px', '700', '24px', INK]);
    expect(await style('#form-group-name-hint')).toEqual(['16px', '400', '24px', GREY]);
    expect(await style('#form-group-phone-error')).toEqual(['16px', '700', '24px', RED]);
  });

  test('error state: 4px red bar, content 20px from its outer edge (Penpot "Error accent" + 16px gap)', async ({ page }) => {
    await page.goto(PAGES[0]);
    const group = page.locator('#form-group-phone').locator('xpath=..');
    expect(await group.evaluate((n) => { const c = getComputedStyle(n); return [c.borderLeftWidth, c.borderLeftStyle, c.borderLeftColor]; }))
      .toEqual(['4px', 'solid', RED]);
    const [g, l] = await Promise.all([group.boundingBox(), page.locator('label[for="form-group-phone"]').boundingBox()]);
    expect(Math.round(l!.x - g!.x)).toBe(20);
  });

  test('groups are 32px apart (Penpot "Ejemplo" form column gap)', async ({ page }) => {
    await page.goto(PAGES[0]);
    const groups = page.locator('#form-group-ex-form-code').locator('xpath=ancestor::figure').locator('.es-form-group');
    const [a, b] = await Promise.all([groups.nth(0).boundingBox(), groups.nth(1).boundingBox()]);
    expect(Math.round(b!.y - (a!.y + a!.height))).toBe(32);
  });

  test('legend is 20px bold with 12px to the options; fieldset has no border', async ({ page }) => {
    await page.goto(PAGES[0]);
    const fieldset = page.locator('#form-group-channel').locator('xpath=ancestor::fieldset');
    expect(await fieldset.evaluate((n) => { const c = getComputedStyle(n); return [c.borderTopStyle, c.paddingTop, c.marginTop]; }))
      .toEqual(['none', '0px', '0px']);
    const legend = fieldset.locator('legend');
    expect(await legend.evaluate((n) => { const c = getComputedStyle(n); return [c.fontSize, c.fontWeight, c.lineHeight]; }))
      .toEqual(['20px', '700', '28px']);
    const [l, r] = await Promise.all([legend.boundingBox(), fieldset.locator('.es-radios__item').first().boundingBox()]);
    expect(Math.round(r!.y - (l!.y + l!.height))).toBe(12);
  });

  test('every described-by id exists and every label points to a field', async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      const bad = await page.evaluate(() => {
        const out: string[] = [];
        for (const el of document.querySelectorAll('.example [aria-describedby]')) {
          for (const id of el.getAttribute('aria-describedby')!.split(/\s+/)) if (!document.getElementById(id)) out.push(id);
        }
        for (const l of document.querySelectorAll<HTMLLabelElement>('.example label')) if (!l.control) out.push(`label:${l.textContent}`);
        return out;
      });
      expect(bad, path).toEqual([]);
    }
  });

  test('error summary link to a radio group scrolls the legend into view and focuses the first option', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 500 });
    await page.goto(PAGES[0]);
    await page.evaluate(() => {
      const li = document.createElement('li');
      li.innerHTML = '<a href="#form-group-channel">radio</a>';
      document.querySelector('.example es-error-summary ul')!.append(li);
    });
    await page.locator('.example es-error-summary a[href="#form-group-channel"]').click();
    await expect(page.locator('#form-group-channel')).toBeFocused();
    const top = await page.locator('#form-group-channel').locator('xpath=ancestor::fieldset/legend').evaluate((n) => n.getBoundingClientRect().top);
    expect(top).toBeGreaterThanOrEqual(0);
    expect(top).toBeLessThan(40);
  });
});
