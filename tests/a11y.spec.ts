import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = [
  '/', '/en/', '/ca/',
  '/estilos/color/', '/en/styles/colour/', '/ca/estils/color/',
  '/componentes/boton/', '/en/components/button/', '/ca/components/boto/',
];

for (const path of PAGES) {
  test(`axe: ${path} has no WCAG 2.1 A/AA violations`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      .analyze();
    const summary = results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
    expect(summary, summary.join('\n')).toEqual([]);
  });
}

test('every page declares its language and links its translations', async ({ page }) => {
  await page.goto('/en/components/button/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('navigation', { name: 'Language' }).getByRole('link', { name: 'Español' }))
    .toHaveAttribute('href', '/componentes/boton/');
  await expect(page.getByRole('navigation', { name: 'Language' }).getByRole('link', { name: 'Català' }))
    .toHaveAttribute('href', '/ca/components/boto/');
});

test('skip link is the first focusable element and moves focus to main', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard test');
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Saltar al contenido principal' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});
