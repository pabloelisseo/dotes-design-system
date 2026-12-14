export const LANGS = ['es', 'en', 'ca'] as const;
export type Lang = (typeof LANGS)[number];
export type Localised<T> = Record<Lang, T>;

export const LANG_NAMES: Localised<string> = { es: 'Español', en: 'English', ca: 'Català' };

/** One entry per page; each language has its own slug. */
export const ROUTES = {
  home: { es: '/', en: '/en/', ca: '/ca/' },
  color: { es: '/estilos/color/', en: '/en/styles/colour/', ca: '/ca/estils/color/' },
  button: { es: '/componentes/boton/', en: '/en/components/button/', ca: '/ca/components/boto/' },
} as const satisfies Record<string, Localised<string>>;
export type PageId = keyof typeof ROUTES;

export const UI = {
  es: {
    serviceName: 'Sistema de diseño',
    skip: 'Saltar al contenido principal',
    langNav: 'Idioma',
    mainNav: 'Menú principal',
    menu: 'Menú',
    nav: { home: 'Inicio', color: 'Color', button: 'Botón' },
    navGroups: { styles: 'Estilos', components: 'Componentes' },
    phase: 'Exploración',
    phaseText: 'Esto no es un sitio oficial. Es una propuesta en desarrollo y puede cambiar.',
    footerLinks: ['Accesibilidad', 'Código fuente', 'Contacto'],
    legal: 'Texto legal del organismo: condiciones de uso y reutilización del contenido.',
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
    nav: { home: 'Home', color: 'Colour', button: 'Button' },
    navGroups: { styles: 'Styles', components: 'Components' },
    phase: 'Exploration',
    phaseText: 'This is not an official site. It is a proposal in progress and may change.',
    footerLinks: ['Accessibility', 'Source code', 'Contact'],
    legal: 'Legal text of the body: terms of use and reuse of the content.',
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
    nav: { home: 'Inici', color: 'Color', button: 'Botó' },
    navGroups: { styles: 'Estils', components: 'Components' },
    phase: 'Exploració',
    phaseText: 'Aquest no és un lloc oficial. És una proposta en desenvolupament i pot canviar.',
    footerLinks: ['Accessibilitat', 'Codi font', 'Contacte'],
    legal: "Text legal de l'organisme: condicions d'ús i reutilització del contingut.",
    code: 'Codi',
    example: 'Exemple',
    copy: 'Copia el codi',
    copied: 'Copiat',
  },
} satisfies Localised<unknown>;

export const PENPOT_URL =
  'https://design.penpot.app/?screen=workspace&team-id=f14c1803-b872-8082-8006-3a521fe404ce&file-id=b91b2e38-9f03-8106-8009-1356d1614b35&page-id=b91b2e38-9f03-8106-8009-1356d1614b36';
