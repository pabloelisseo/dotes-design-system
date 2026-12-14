import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

// Every page in the built site (npm run build). Falls back to the core pages.
function builtPages(dir = 'site/dist'): string[] {
  if (!existsSync(dir)) return ['/', '/en/', '/ca/'];
  const out: string[] = [];
  const walk = (d: string) => {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (f === 'index.html') out.push('/' + relative('site/dist', d).split('\\').join('/') + (d === 'site/dist' ? '' : '/'));
    }
  };
  walk(dir);
  return out.map((p) => p.replace(/^\/\/$/, '/')).sort();
}

for (const path of builtPages()) {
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

test('no page scrolls sideways on a phone', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  for (const path of builtPages()) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect.soft(overflow, path).toBeLessThanOrEqual(0);
  }
});

test('side menu is collapsed on a phone and opens on demand', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/componentes/boton/');
  const nav = page.getByRole('navigation', { name: 'Menú principal' });
  await expect(nav.getByRole('link', { name: 'Tabla' })).toBeHidden();
  await nav.getByText('Menú', { exact: true }).click();
  await expect(nav.getByRole('link', { name: 'Tabla' })).toBeVisible();
});

test('the government identity appears only inside component examples', async ({ page }) => {
  for (const path of ['/', '/en/about/', '/componentes/cabecera/', '/ca/components/peu-de-pagina/']) {
    await page.goto(path);
    const outside = await page.evaluate(() =>
      [...document.querySelectorAll('img[src*="escudo"], [class*="__wordmark"], [class*="__flag"]')]
        .filter((el) => !el.closest('.example__preview')).length);
    expect(outside, path).toBe(0);
  }
});

test('nothing on the site submits data', async ({ page }) => {
  for (const path of builtPages()) {
    await page.goto(path);
    expect(await page.locator('form[action], form[method="post" i]').count(), path).toBe(0);
  }
  // Even a form added to an example later is stopped before it submits.
  await page.goto('/');
  const submitted = await page.evaluate(() => {
    const f = document.createElement('form');
    f.innerHTML = '<button type="submit">x</button>';
    document.body.append(f);
    let prevented = false;
    document.addEventListener('submit', (e) => { prevented = e.defaultPrevented; });
    f.querySelector('button')!.click();
    return !prevented;
  });
  expect(submitted).toBe(false);
});

test('About page: who makes it and that it is not official, in every language', async ({ page }) => {
  for (const [path, text] of [['/acerca-de/', 'no tiene relación con el Gobierno de España'], ['/en/about/', 'no connection to the Government of Spain'], ['/ca/quant-a/', 'no té relació amb el Govern d’Espanya']]) {
    await page.goto(path);
    await expect(page.locator('main .lead')).toContainText(text);
    await expect(page.locator('main').getByRole('link', { name: '@pabloelisseo' }).first()).toHaveAttribute('href', 'https://github.com/pabloelisseo');
  }
});
