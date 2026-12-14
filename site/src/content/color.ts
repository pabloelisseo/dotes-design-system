import type { Localised } from '../lib/i18n';

export const meta: Localised<{ title: string; description: string }> = {
  es: { title: 'Color', description: 'La paleta de marca y los colores de uso de .ES, generados desde los tokens de Penpot.' },
  en: { title: 'Colour', description: 'The .ES brand palette and colours for use, generated from the Penpot tokens.' },
  ca: { title: 'Color', description: "La paleta de marca i els colors d'ús de .ES, generats a partir dels tokens de Penpot." },
};

/** Brand palette. Hex comes from the tokens; print values come from the identity guidelines. */
export const brand = [
  { token: 'color.red.700', name: { es: 'Rojo', en: 'Red', ca: 'Vermell' }, cmyk: '21, 100, 95, 15', pantone: '7621 C' },
  { token: 'color.yellow.flag', name: { es: 'Amarillo', en: 'Yellow', ca: 'Groc' }, cmyk: '2, 29, 95, 0', pantone: '123 C' },
  { token: 'color.navy.900', name: { es: 'Azul marino', en: 'Navy', ca: 'Blau marí' }, cmyk: '98, 83, 37, 35', pantone: '7546 C' },
  { token: 'color.neutral.0', name: { es: 'Blanco', en: 'White', ca: 'Blanc' }, cmyk: '0, 0, 0, 0', pantone: '663 C' },
];

/** Contrast pairs checked at build time: [foreground, background, use, minimum]. */
export const pairs: [string, string, Localised<string>, number][] = [
  ['color.action.primary.text', 'color.action.primary.bg', { es: 'Texto de botón principal y de inicio', en: 'Primary and Start button text', ca: "Text de botó principal i d'inici" }, 4.5],
  ['color.action.primary.text', 'color.action.primary.bg-hover', { es: 'Botón principal al pasar el ratón', en: 'Primary button on hover', ca: 'Botó principal en passar-hi el ratolí' }, 4.5],
  ['color.action.secondary.text', 'color.action.secondary.bg', { es: 'Botón secundario, texto de enlace', en: 'Secondary button, link text', ca: 'Botó secundari, text d’enllaç' }, 4.5],
  ['color.action.secondary.text', 'color.action.secondary.bg-hover', { es: 'Botón secundario al pasar el ratón', en: 'Secondary button on hover', ca: 'Botó secundari en passar-hi el ratolí' }, 4.5],
  ['color.action.warning.text', 'color.action.warning.bg', { es: 'Texto de botón de advertencia', en: 'Warning button text', ca: "Text de botó d'advertència" }, 4.5],
  ['color.feedback.error', 'color.surface.default', { es: 'Mensajes de error', en: 'Error messages', ca: "Missatges d'error" }, 4.5],
  ['color.text.secondary', 'color.surface.default', { es: 'Texto secundario (pistas)', en: 'Secondary text (hints)', ca: 'Text secundari (pistes)' }, 4.5],
  ['color.link.visited', 'color.surface.default', { es: 'Enlace visitado', en: 'Visited link', ca: 'Enllaç visitat' }, 4.5],
  ['color.feedback.success', 'color.surface.default', { es: 'Éxito', en: 'Success', ca: 'Èxit' }, 4.5],
  ['color.text.inverse', 'color.surface.inverse', { es: 'Texto sobre azul marino', en: 'Text on navy', ca: 'Text sobre blau marí' }, 4.5],
  ['color.action.inverse.text', 'color.action.inverse.bg', { es: 'Botón inverso', en: 'Inverse button', ca: 'Botó invers' }, 4.5],
  ['color.focus.ring', 'color.surface.default', { es: 'Anillo de foco sobre blanco', en: 'Focus ring on white', ca: 'Anell de focus sobre blanc' }, 3],
  ['color.focus.ring-inverse', 'color.surface.inverse', { es: 'Anillo de foco sobre azul marino', en: 'Focus ring on navy', ca: 'Anell de focus sobre blau marí' }, 3],
  ['color.link.focus-text', 'color.link.focus-bg', { es: 'Enlace con foco (texto sobre amarillo)', en: 'Focused link (text on yellow)', ca: 'Enllaç amb focus (text sobre groc)' }, 4.5],
  ['color.action.disabled.text', 'color.action.disabled.bg', { es: 'Desactivado (token sin uso)', en: 'Disabled (unused token)', ca: 'Desactivat (token sense ús)' }, 4.5],
];

export const groups: { prefix: string; label: Localised<string> }[] = [
  { prefix: 'color.action.', label: { es: 'Acción', en: 'Action', ca: 'Acció' } },
  { prefix: 'color.text.', label: { es: 'Texto', en: 'Text', ca: 'Text' } },
  { prefix: 'color.surface.', label: { es: 'Superficie', en: 'Surface', ca: 'Superfície' } },
  { prefix: 'color.border.', label: { es: 'Borde', en: 'Border', ca: 'Vora' } },
  { prefix: 'color.link.', label: { es: 'Enlace', en: 'Link', ca: 'Enllaç' } },
  { prefix: 'color.focus.', label: { es: 'Foco', en: 'Focus', ca: 'Focus' } },
  { prefix: 'color.feedback.', label: { es: 'Estados', en: 'Feedback', ca: 'Estats' } },
  { prefix: 'color.brand.', label: { es: 'Marca', en: 'Brand', ca: 'Marca' } },
];

export const copy = {
  es: {
    h1: 'Color',
    lead: 'Usa siempre el token de uso (por ejemplo, color.action.primary.bg), nunca el valor hexadecimal. Así un cambio en Penpot llega a todos los servicios.',
    brandH: 'Paleta de marca',
    brandIntro: 'Los colores de la identidad institucional. El azul de acción no forma parte de ella: el rojo se reserva para errores y acciones destructivas, para que nunca compita con ellos.',
    cols: { colour: 'Color', hex: 'Hex', rgb: 'RGB', cmyk: 'CMYK', pantone: 'Pantone', token: 'Token', css: 'Variable CSS', value: 'Valor', alias: 'Apunta a', use: 'Uso', ratio: 'Contraste', needed: 'Mínimo', result: 'Resultado' },
    semanticH: 'Colores de uso',
    semanticIntro: 'Tokens del conjunto «semantic». Cada uno apunta a un color base del conjunto «core».',
    contrastH: 'Contraste',
    contrastIntro: 'Calculado al generar esta página a partir de los tokens, con la fórmula de WCAG 2.1. Si un cambio en Penpot rompe un par, se ve aquí.',
    pass: 'Cumple', fail: 'No cumple',
    coreH: 'Colores base',
    coreIntro: 'Tokens del conjunto «core». No los uses directamente en componentes ni en servicios.',
    source: 'Fuente: tokens de Penpot, conjuntos «core» y «semantic».',
  },
  en: {
    h1: 'Colour',
    lead: 'Always use the purpose token (for example, color.action.primary.bg), never the hex value. That way a change in Penpot reaches every service.',
    brandH: 'Brand palette',
    brandIntro: 'The colours of the institutional identity. The action blue is not part of it: red is kept for errors and destructive actions, so it never competes with them.',
    cols: { colour: 'Colour', hex: 'Hex', rgb: 'RGB', cmyk: 'CMYK', pantone: 'Pantone', token: 'Token', css: 'CSS variable', value: 'Value', alias: 'Points to', use: 'Use', ratio: 'Contrast', needed: 'Minimum', result: 'Result' },
    semanticH: 'Colours for use',
    semanticIntro: 'Tokens in the “semantic” set. Each one points to a base colour in the “core” set.',
    contrastH: 'Contrast',
    contrastIntro: 'Computed from the tokens when this page is built, with the WCAG 2.1 formula. If a change in Penpot breaks a pair, it shows here.',
    pass: 'Pass', fail: 'Fail',
    coreH: 'Base colours',
    coreIntro: 'Tokens in the “core” set. Do not use them directly in components or services.',
    source: 'Source: Penpot tokens, “core” and “semantic” sets.',
  },
  ca: {
    h1: 'Color',
    lead: "Fes servir sempre el token d'ús (per exemple, color.action.primary.bg), mai el valor hexadecimal. Així un canvi a Penpot arriba a tots els serveis.",
    brandH: 'Paleta de marca',
    brandIntro: "Els colors de la identitat institucional. El blau d'acció no en forma part: el vermell es reserva per a errors i accions destructives, perquè no hi competeixi mai.",
    cols: { colour: 'Color', hex: 'Hex', rgb: 'RGB', cmyk: 'CMYK', pantone: 'Pantone', token: 'Token', css: 'Variable CSS', value: 'Valor', alias: 'Apunta a', use: 'Ús', ratio: 'Contrast', needed: 'Mínim', result: 'Resultat' },
    semanticH: "Colors d'ús",
    semanticIntro: 'Tokens del conjunt «semantic». Cadascun apunta a un color base del conjunt «core».',
    contrastH: 'Contrast',
    contrastIntro: "Calculat a partir dels tokens en generar aquesta pàgina, amb la fórmula de WCAG 2.1. Si un canvi a Penpot trenca una parella, es veu aquí.",
    pass: 'Compleix', fail: 'No compleix',
    coreH: 'Colors base',
    coreIntro: 'Tokens del conjunt «core». No els facis servir directament en components ni en serveis.',
    source: 'Font: tokens de Penpot, conjunts «core» i «semantic».',
  },
} as const;
