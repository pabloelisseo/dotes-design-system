export const LANGS = ['es', 'en', 'ca'] as const;
export type Lang = (typeof LANGS)[number];
export type Localised<T> = Record<Lang, T>;

/** Author of this independent project. */
export const AUTHOR = { handle: '@pabloelisseo', url: 'https://github.com/pabloelisseo' } as const;

export const LANG_NAMES: Localised<string> = { es: 'Español', en: 'English', ca: 'Català' };

/** One entry per page; each language has its own slug. */
export const ROUTES = {
  home: { es: '/', en: '/en/', ca: '/ca/' },
  color: { es: '/estilos/color/', en: '/en/styles/colour/', ca: '/ca/estils/color/' },
  button: { es: '/componentes/boton/', en: '/en/components/button/', ca: '/ca/components/boto/' },
  about: { es: '/acerca-de/', en: '/en/about/', ca: '/ca/quant-a/' },
} as const satisfies Record<string, Localised<string>>;
export type PageId = keyof typeof ROUTES;

export const UI = {
  es: {
    serviceName: 'Sistema de diseño',
    skip: 'Saltar al contenido principal',
    langNav: 'Idioma',
    mainNav: 'Menú principal',
    menu: 'Menú',
    nav: { home: 'Inicio', about: 'Acerca de', color: 'Color', button: 'Botón' },
    navGroups: { styles: 'Estilos', components: 'Componentes' },
    independent: 'Proyecto independiente',
    phase: 'No oficial',
    phaseText: 'Proyecto personal sin relación con el Gobierno de España ni con ningún organismo público. Es una propuesta en desarrollo y puede cambiar.',
    phaseLink: 'Más información',
    footerLinks: { about: 'Acerca de este proyecto', github: 'GitHub' },
    legal: 'Proyecto personal e independiente de {author}. No es un sitio oficial y no tiene relación con el Gobierno de España ni con ningún organismo público. El escudo y la identidad del Gobierno de España solo aparecen en los ejemplos de componentes, para mostrar cómo se verían.',
    code: 'Código',
    example: 'Ejemplo',
    copy: 'Copiar código',
    copied: 'Copiado',
  },
  en: {
    serviceName: 'Design System',
    skip: 'Skip to main content',
    langNav: 'Language',
    mainNav: 'Main menu',
    menu: 'Menu',
    nav: { home: 'Home', about: 'About', color: 'Colour', button: 'Button' },
    navGroups: { styles: 'Styles', components: 'Components' },
    independent: 'Independent project',
    phase: 'Unofficial',
    phaseText: 'A personal project with no connection to the Government of Spain or any public body. It is a proposal in progress and may change.',
    phaseLink: 'Find out more',
    footerLinks: { about: 'About this project', github: 'GitHub' },
    legal: 'An independent personal project by {author}. This is not an official site and has no connection to the Government of Spain or any public body. The coat of arms and the Government of Spain identity appear only in component examples, to show how they would look.',
    code: 'Code',
    example: 'Example',
    copy: 'Copy code',
    copied: 'Copied',
  },
  ca: {
    serviceName: 'Sistema de disseny',
    skip: 'Salta al contingut principal',
    langNav: 'Idioma',
    mainNav: 'Menú principal',
    menu: 'Menú',
    nav: { home: 'Inici', about: 'Quant a', color: 'Color', button: 'Botó' },
    navGroups: { styles: 'Estils', components: 'Components' },
    independent: 'Projecte independent',
    phase: 'No oficial',
    phaseText: 'Projecte personal sense relació amb el Govern d’Espanya ni amb cap organisme públic. És una proposta en desenvolupament i pot canviar.',
    phaseLink: 'Més informació',
    footerLinks: { about: 'Quant a aquest projecte', github: 'GitHub' },
    legal: 'Projecte personal i independent de {author}. No és un lloc oficial i no té relació amb el Govern d’Espanya ni amb cap organisme públic. L’escut i la identitat del Govern d’Espanya només apareixen als exemples de components, per mostrar com es veurien.',
    code: 'Codi',
    example: 'Exemple',
    copy: 'Copia el codi',
    copied: 'Copiat',
  },
} satisfies Localised<unknown>;

export const PENPOT_URL =
  'https://design.penpot.app/?screen=workspace&team-id=f14c1803-b872-8082-8006-3a521fe404ce&file-id=b91b2e38-9f03-8106-8009-1356d1614b35&page-id=b91b2e38-9f03-8106-8009-1356d1614b36';
