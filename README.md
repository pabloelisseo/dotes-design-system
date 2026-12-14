# .ES Design System

An exploration of a single design system for Spain's central government (AGE),
modelled on GOV.UK, Designers Italia and DSFR. **Not an official site or product.**
An independent personal project by [@pabloelisseo](https://github.com/pabloelisseo), with no
connection to the Government of Spain or any public body.

### Keeping it clearly unofficial

- The site has its own brand (".ES Design System · Independent project"). The Government of Spain
  lockup (coat of arms, "GOBIERNO DE ESPAÑA", flag separator) appears **only inside the Header and
  Footer examples**, never in the site's own header or footer. A test enforces this.
- The phase banner reads "Unofficial" on every page and links to the About page; the footer repeats the
  disclaimer and names the author.
- Nothing submits data: there are no forms with `action`, and a site script cancels any `submit`.
  The About page says the site uses no cookies, analytics or third-party services. If you add any
  (for example the host's analytics), update that page.
- Don't host it on a domain that suggests an official site, and don't register ".ES" with the coat of
  arms or flag as a trademark.

Penpot is the design source. Tokens flow to code automatically, components are
rebuilt in code by hand, and the website documents both with the real code.

```
packages/tokens     @es/tokens    Penpot tokens → strict DTCG → Style Dictionary → CSS / SCSS / JS / JSON
packages/frontend   @es/frontend  22 components in HTML + CSS; optional JS enhancements (error summary, notification banner)
site                Astro docs site in ES / EN / CAT, built from the two packages
tests               Playwright: axe on every page, Button size/colour/keyboard/focus checks
```

## Run it

```sh
npm install
npm run build              # tokens → frontend → site
npm run dev                # docs site at http://localhost:4321
npm run test:unit          # token transform tests
npx playwright install chromium && npm test   # axe + Button tests (desktop and mobile)
```

Needs Node 22.12 or later. Astro is pinned to 6.4.8 because Astro 7.5 needs Node 22.23.4 or later.

## Adding or changing a component

Each component lives in its own files; nothing shared needs editing:

- `packages/frontend/src/components/<id>/<id>.css` (and optional `<id>.js`, a self-contained custom element)
- `site/src/content/components/<id>.ts` — the docs page in ES / EN / CAT (`ComponentDoc` in `site/src/lib/components.ts`)
- `tests/components/<id>.spec.ts` — axe plus checks against the Penpot values

Routes, the side menu and the axe run over every page are generated from these.

## Updating tokens from Penpot

1. In Penpot, open the Tokens panel → **Export** → single JSON file.
   (Or run `packages/tokens/scripts/penpot-export-snippet.js` through the Penpot MCP.)
2. Save it as `packages/tokens/penpot/tokens.json`.
3. `npm run build`. The transform fails on broken references or unknown token types,
   the colour page recomputes every contrast pair, and the site build fails if a token
   the Button uses has disappeared.

## Coat of arms

`site/public/escudo.png` is the official coat of arms (RD 2964/1981), exported from the
Penpot file as a 256 px PNG. It is **provisional**: before production, replace it with the vector
file from the AGE institutional identity portal. Keep the 64 × 85 frame (shield at the top) so it
lines up with the wordmark.

## Versions

Each component carries a version (`Button v0.1.0`) that should match the Penpot component.
