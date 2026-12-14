import { LANGS, ROUTES, type Lang, type Localised } from './i18n';
import { COMPONENTS, componentRoute } from './components';

/** Every page of the site: the hand-written ones plus one per documented component. */
export const ALL_ROUTES: Record<string, Localised<string>> = { ...ROUTES };
for (const c of COMPONENTS) {
  if (ALL_ROUTES[c.id]) throw new Error(`Duplicate page id "${c.id}"`);
  ALL_ROUTES[c.id] = Object.fromEntries(LANGS.map((l) => [l, componentRoute(c, l)])) as Localised<string>;
}

/** Component pages for the side navigation, sorted by localised name. Button is hand-written. */
export function componentNav(lang: Lang, buttonName: string) {
  return [
    { id: 'button', name: buttonName },
    ...COMPONENTS.map((c) => ({ id: c.id, name: c.name[lang] })),
  ].sort((a, b) => a.name.localeCompare(b.name, lang));
}
