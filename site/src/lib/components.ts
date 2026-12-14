// Component documentation registry.
// Each component documents itself in site/src/content/components/<id>.ts by
// exporting `component: ComponentDoc`. Pages, routes and navigation are built
// from these files, so adding a component never touches shared site code.
import type { Lang, Localised } from './i18n';

export type Block =
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  /** Plain text paragraph. */
  | { type: 'p'; text: string }
  /** Trusted, authored HTML paragraph content (links, <code>). No <p> wrapper needed. */
  | { type: 'html'; html: string }
  | { type: 'list'; items: string[] }
  /** Live example: `html` is rendered as-is AND shown as code. Must be real @es/frontend markup. */
  | { type: 'example'; id: string; html: string; label?: string; inverse?: boolean }
  | { type: 'code'; code: string; label: string }
  | { type: 'dodont'; do: { title: string; text: string }; dont: { title: string; text: string } }
  | { type: 'inset'; text: string };

export interface ComponentDoc {
  /** kebab-case, matches packages/frontend/src/components/<id>/ */
  id: string;
  /** Semantic version; must match the Penpot component. */
  version: string;
  /** Name of the component(s) in the Penpot library. */
  penpot: string[];
  slugs: Localised<string>;
  name: Localised<string>;
  /** One sentence: what it is for. Used as lead and meta description. */
  description: Localised<string>;
  /** Token names the component's CSS uses; the build fails if any disappear. */
  tokens: string[];
  /** Page body, after the lead. The "Design and version" section is added automatically. */
  body: Localised<Block[]>;
}

const modules = import.meta.glob<{ component: ComponentDoc }>('../content/components/*.ts', { eager: true });

export const COMPONENTS: ComponentDoc[] = Object.entries(modules).map(([file, m]) => {
  if (!m.component) throw new Error(`${file} must export "component"`);
  return m.component;
});

const PREFIX: Localised<string> = { es: '/componentes/', en: '/en/components/', ca: '/ca/components/' };
export const componentRoute = (c: ComponentDoc, lang: Lang) => `${PREFIX[lang]}${c.slugs[lang]}/`;
