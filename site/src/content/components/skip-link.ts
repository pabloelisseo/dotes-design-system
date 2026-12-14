import type { ComponentDoc } from '../../lib/components';

export const component: ComponentDoc = {
  id: 'skip-link',
  version: '0.1.0',
  penpot: ['Skip link'],
  slugs: { es: 'enlace-saltar-contenido', en: 'skip-link', ca: 'enllac-saltar-contingut' },
  name: { es: 'Enlace para saltar al contenido', en: 'Skip link', ca: 'Enllaç per saltar al contingut' },
  description: {
    es: 'Usa este enlace para que quien navega con teclado pueda ir directo al contenido principal sin recorrer la cabecera.',
    en: 'Use a skip link so keyboard users can go straight to the main content without tabbing through the header.',
    ca: 'Fes servir aquest enllaç perquè qui navega amb teclat pugui anar directament al contingut principal sense recórrer la capçalera.',
  },
  tokens: [
    'color.link.focus-bg', 'color.link.focus-text', 'spacing.3', 'spacing.4',
    'font.family.base', 'font.size.md', 'font.weight.regular', 'focus.ring-width',
  ],
  body: {
    es: [
      { type: 'inset', text: 'El enlace está oculto hasta que recibe el foco. Para verlo, haz clic en el texto de esta caja y pulsa Tab.' },
      { type: 'example', id: 'skip-link-default', html: '<a href="#main" class="es-skip-link">Saltar al contenido principal</a>' },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'En todas las páginas del servicio, como primer elemento dentro de <body>.' },
        dont: { title: 'Cuándo no usarlo', text: 'No lo uses para saltar a otras partes de la página. Un solo enlace, al contenido principal.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Está oculto a la vista, pero no para los lectores de pantalla.',
        'Al pulsar Tab por primera vez aparece arriba del todo, en una caja amarilla.',
        'Al activarlo, el foco pasa al contenido principal y la siguiente pulsación de Tab sigue desde ahí.',
        'No necesita JavaScript.',
      ] },
      { type: 'code', label: 'Estructura de la página', code: '<body class="es-template">\n  <a href="#main" class="es-skip-link">Saltar al contenido principal</a>\n  <header class="es-header">…</header>\n  <main id="main" tabindex="-1">…</main>\n</body>' },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'Ponlo justo después de abrir <body>, antes de la cabecera.',
        'El destino debe ser <main> con id="main" y tabindex="-1", para que reciba el foco en todos los navegadores.',
        'Escribe el texto en el idioma de la página.',
      ] },
    ],
    en: [
      { type: 'inset', text: 'The link is hidden until it gets focus. To see it, click the text of this box and press Tab.' },
      { type: 'example', id: 'skip-link-default', html: '<a href="#main" class="es-skip-link">Skip to main content</a>' },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'On every page of the service, as the first element inside <body>.' },
        dont: { title: 'When not to use this component', text: 'Do not use it to skip to other parts of the page. One link only, to the main content.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'It is hidden from view, but not from screen readers.',
        'The first press of Tab shows it at the very top, in a yellow box.',
        'When activated, focus moves to the main content and the next Tab carries on from there.',
        'It does not need JavaScript.',
      ] },
      { type: 'code', label: 'Page structure', code: '<body class="es-template">\n  <a href="#main" class="es-skip-link">Skip to main content</a>\n  <header class="es-header">…</header>\n  <main id="main" tabindex="-1">…</main>\n</body>' },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'Put it straight after the opening <body> tag, before the header.',
        'The target must be <main> with id="main" and tabindex="-1", so it gets focus in every browser.',
        'Write the text in the language of the page.',
      ] },
    ],
    ca: [
      { type: 'inset', text: "L'enllaç està amagat fins que rep el focus. Per veure'l, fes clic al text d'aquest requadre i prem Tab." },
      { type: 'example', id: 'skip-link-default', html: '<a href="#main" class="es-skip-link">Salta al contingut principal</a>' },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: 'A totes les pàgines del servei, com a primer element dins de <body>.' },
        dont: { title: 'Quan no fer-lo servir', text: "No el facis servir per saltar a altres parts de la pàgina. Un sol enllaç, al contingut principal." } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        'Està amagat a la vista, però no per als lectors de pantalla.',
        'En prémer Tab per primer cop apareix a dalt de tot, en un requadre groc.',
        "En activar-lo, el focus passa al contingut principal i la següent pulsació de Tab continua des d'allà.",
        'No necessita JavaScript.',
      ] },
      { type: 'code', label: 'Estructura de la pàgina', code: '<body class="es-template">\n  <a href="#main" class="es-skip-link">Salta al contingut principal</a>\n  <header class="es-header">…</header>\n  <main id="main" tabindex="-1">…</main>\n</body>' },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        "Posa'l just després d'obrir <body>, abans de la capçalera.",
        'La destinació ha de ser <main> amb id="main" i tabindex="-1", perquè rebi el focus a tots els navegadors.',
        "Escriu el text en l'idioma de la pàgina.",
      ] },
    ],
  },
};
