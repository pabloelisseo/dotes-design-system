import type { ComponentDoc } from '../../lib/components';

const footer = (links: string[], legal: string) => `<footer class="es-footer">
  <div class="es-footer__container">
    <ul class="es-footer__links">
${links.map((l) => `      <li><a class="es-footer__link" href="#">${l}</a></li>`).join('\n')}
    </ul>
    <hr class="es-footer__divider">
    <div class="es-footer__bottom">
      <span class="es-footer__lockup">
        <img class="es-footer__escudo" src="/escudo.png" alt="" width="64" height="85">
        <span class="es-footer__wordmark" lang="es">GOBIERNO<br>DE ESPAÑA</span>
      </span>
      <p class="es-footer__legal">${legal}</p>
    </div>
  </div>
</footer>`;

export const component: ComponentDoc = {
  id: 'footer',
  version: '0.1.0',
  penpot: ['Footer', 'Escudo'],
  slugs: { es: 'pie-de-pagina', en: 'footer', ca: 'peu-de-pagina' },
  name: { es: 'Pie de página', en: 'Footer', ca: 'Peu de pàgina' },
  description: {
    es: 'Usa el pie de página para los enlaces de apoyo del servicio y su texto legal.',
    en: 'Use the footer for the service’s support links and its legal text.',
    ca: 'Fes servir el peu de pàgina per als enllaços de suport del servei i el seu text legal.',
  },
  tokens: [
    'color.surface.subtle', 'color.text.primary', 'color.text.secondary', 'color.border.subtle',
    'color.link.focus-bg', 'color.link.focus-text', 'border.width.thin', 'border.width.thick',
    'spacing.2', 'spacing.3', 'spacing.4', 'spacing.5', 'spacing.6',
    'font.family.base', 'font.size.sm', 'font.size.md', 'font.weight.bold', 'focus.ring-width',
  ],
  body: {
    es: [
      { type: 'example', id: 'footer-default', html: footer(
        ['Accesibilidad', 'Aviso legal', 'Privacidad', 'Cookies', 'Mapa del sitio', 'Contacto'],
        'Texto legal del organismo: condiciones de uso y reutilización del contenido.') },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'En todas las páginas del servicio, al final.' },
        dont: { title: 'Cuándo no usarlo', text: 'No lo uses para la navegación principal ni para contenido que la persona necesita para hacer el trámite.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Arriba, una fila de enlaces de apoyo: accesibilidad, aviso legal, privacidad, cookies, contacto. Pasan a varias líneas si no caben.',
        'Debajo de una línea divisoria, el escudo con «GOBIERNO DE ESPAÑA» y el texto legal.',
        'Los enlaces van en el color del texto, no en azul, para no competir con el contenido.',
      ] },
      { type: 'h2', text: 'El texto legal es tuyo' },
      { type: 'p', text: 'El texto legal es un hueco que cada organismo rellena con sus propias condiciones de uso y reutilización del contenido, según la Ley 37/2007 y su propia política. El sistema de diseño no fija ninguna licencia.' },
      { type: 'list', items: [
        'Escribe quién es el titular y en qué condiciones se puede reutilizar el contenido.',
        'Si enlazas a la licencia o al aviso legal completo, usa la clase es-footer__link.',
        'Escríbelo en el idioma de la página.',
      ] },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'Usa <footer> fuera de <main> para que sea el punto de referencia «contentinfo» de la página.',
        'Incluye siempre el enlace a la declaración de accesibilidad.',
        'El escudo lleva alt="" porque el texto «GOBIERNO DE ESPAÑA» ya va al lado.',
      ] },
    ],
    en: [
      { type: 'example', id: 'footer-default', html: footer(
        ['Accessibility', 'Legal notice', 'Privacy', 'Cookies', 'Sitemap', 'Contact'],
        'Legal text of the body: terms of use and reuse of the content.') },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'At the end of every page of the service.' },
        dont: { title: 'When not to use this component', text: 'Do not use it for the main navigation or for content people need to complete the task.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'At the top, a row of support links: accessibility, legal notice, privacy, cookies, contact. They wrap onto more lines if they do not fit.',
        'Below a divider, the coat of arms with “GOBIERNO DE ESPAÑA” and the legal text.',
        'The links use the text colour, not blue, so they do not compete with the content.',
      ] },
      { type: 'h2', text: 'The legal text is yours' },
      { type: 'p', text: 'The legal text is a slot that each body fills with its own terms of use and reuse of the content, under Law 37/2007 and its own policy. The design system does not set any licence.' },
      { type: 'list', items: [
        'Say who owns the content and on what terms it can be reused.',
        'If you link to the licence or the full legal notice, use the es-footer__link class.',
        'Write it in the language of the page.',
      ] },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'Use <footer> outside <main> so it becomes the page’s “contentinfo” landmark.',
        'Always include the link to the accessibility statement.',
        'The coat of arms has alt="" because “GOBIERNO DE ESPAÑA” is written next to it.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'footer-default', html: footer(
        ['Accessibilitat', 'Avís legal', 'Privadesa', 'Galetes', 'Mapa del lloc', 'Contacte'],
        "Text legal de l'organisme: condicions d'ús i reutilització del contingut.") },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: 'A totes les pàgines del servei, al final.' },
        dont: { title: 'Quan no fer-lo servir', text: 'No el facis servir per a la navegació principal ni per a contingut que la persona necessita per fer el tràmit.' } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        'A dalt, una fila d’enllaços de suport: accessibilitat, avís legal, privadesa, galetes, contacte. Passen a diverses línies si no hi caben.',
        'Sota una línia divisòria, l’escut amb «GOBIERNO DE ESPAÑA» i el text legal.',
        'Els enllaços van en el color del text, no en blau, per no competir amb el contingut.',
      ] },
      { type: 'h2', text: 'El text legal és teu' },
      { type: 'p', text: "El text legal és un espai que cada organisme omple amb les seves pròpies condicions d'ús i reutilització del contingut, d'acord amb la Llei 37/2007 i la seva pròpia política. El sistema de disseny no fixa cap llicència." },
      { type: 'list', items: [
        'Escriu qui n’és el titular i en quines condicions es pot reutilitzar el contingut.',
        'Si enllaces a la llicència o a l’avís legal complet, fes servir la classe es-footer__link.',
        "Escriu-lo en l'idioma de la pàgina.",
      ] },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        'Fes servir <footer> fora de <main> perquè sigui el punt de referència «contentinfo» de la pàgina.',
        "Inclou sempre l'enllaç a la declaració d'accessibilitat.",
        "L'escut porta alt=\"\" perquè el text «GOBIERNO DE ESPAÑA» ja hi és al costat.",
      ] },
    ],
  },
};
