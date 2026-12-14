import type { ComponentDoc } from '../../lib/components';

const ex = (label: string, items: string[]) => `<nav class="es-breadcrumbs" aria-label="${label}">
  <ol class="es-breadcrumbs__list">
${items.map((t) => `    <li class="es-breadcrumbs__item"><a class="es-link es-breadcrumbs__link" href="#">${t}</a></li>`).join('\n')}
  </ol>
</nav>`;

export const component: ComponentDoc = {
  id: 'breadcrumbs',
  version: '0.1.0',
  penpot: ['Breadcrumbs'],
  slugs: { es: 'ruta-de-navegacion', en: 'breadcrumbs', ca: 'ruta-de-navegacio' },
  name: { es: 'Ruta de navegación', en: 'Breadcrumbs', ca: 'Ruta de navegació' },
  description: {
    es: 'Usa la ruta de navegación para mostrar dónde está la página dentro del sitio y para subir de nivel con un clic.',
    en: 'Use breadcrumbs to show where a page sits within the site and to let people go up a level in one click.',
    ca: "Fes servir la ruta de navegació per mostrar on és la pàgina dins del lloc web i per pujar de nivell amb un clic.",
  },
  tokens: ['color.text.primary', 'color.text.secondary', 'font.family.base', 'font.size.sm', 'spacing.2', 'spacing.4'],
  body: {
    es: [
      { type: 'example', id: 'breadcrumbs-default', html: ex('Ruta de navegación', ['Inicio', 'Trámites', 'Cita previa']) },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'En sitios con varios niveles de páginas, para que la gente se oriente y vuelva a secciones anteriores.' },
        dont: { title: 'Cuándo no usarlo', text: 'No la uses en un proceso de varios pasos, como un formulario: usa el enlace «Volver». Tampoco si el sitio tiene un solo nivel.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Ponla arriba, antes del contenido principal y del título de la página.',
        'Enlaza las páginas superiores, desde la portada hasta la sección actual. No hace falta incluir la página actual: su título está justo debajo.',
      ] },
      { type: 'html', html: 'Si necesitas mostrar la página actual, ponla al final sin enlace y con <code>aria-current="page"</code> en su <code>li</code>.' },
      { type: 'html', html: 'En pantallas estrechas, los elementos pasan a la línea siguiente. Si la ruta es larga, añade <code>es-breadcrumbs--collapse-on-mobile</code> al <code>nav</code>: en móvil solo se verán el primer y el último elemento.' },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'html', html: 'Es un elemento <code>nav</code> con <code>aria-label</code>, así aparece como zona de navegación con nombre propio. Los elementos van en una lista ordenada (<code>ol</code>), y los lectores de pantalla anuncian cuántos hay.' },
      { type: 'list', items: [
        'Las flechas que separan los elementos son decorativas y no se leen.',
        'Al recibir el foco, cada enlace se resalta en amarillo, como el resto de enlaces.',
      ] },
    ],
    en: [
      { type: 'example', id: 'breadcrumbs-default', html: ex('Breadcrumb', ['Home', 'Services', 'Book an appointment']) },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'On sites with several levels of pages, to help people find their way and go back to earlier sections.' },
        dont: { title: 'When not to use this component', text: 'Do not use them in a process with several steps, such as a form: use a back link. Do not use them if the site has only one level.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'Put them at the top, before the main content and the page heading.',
        'Link to the parent pages, from the home page down to the current section. You do not need to include the current page: its heading is just below.',
      ] },
      { type: 'html', html: 'If you need to show the current page, add it last without a link and with <code>aria-current="page"</code> on its <code>li</code>.' },
      { type: 'html', html: 'On narrow screens, items wrap onto the next line. If the trail is long, add <code>es-breadcrumbs--collapse-on-mobile</code> to the <code>nav</code>: on mobile, only the first and last items show.' },
      { type: 'h2', text: 'Accessibility' },
      { type: 'html', html: 'It is a <code>nav</code> element with an <code>aria-label</code>, so it shows up as a named navigation landmark. The items are an ordered list (<code>ol</code>), and screen readers announce how many there are.' },
      { type: 'list', items: [
        'The arrows between items are decorative and are not read out.',
        'When a link gets focus, it is highlighted in yellow, like every other link.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'breadcrumbs-default', html: ex('Ruta de navegació', ['Inici', 'Tràmits', 'Cita prèvia']) },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: "En llocs web amb diversos nivells de pàgines, perquè la gent s'orienti i torni a seccions anteriors." },
        dont: { title: 'Quan no fer-lo servir', text: "No la facis servir en un procés de diversos passos, com un formulari: fes servir l'enllaç «Tornar». Tampoc si el lloc web té un sol nivell." } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        "Posa-la a dalt, abans del contingut principal i del títol de la pàgina.",
        "Enllaça les pàgines superiors, des de la portada fins a la secció actual. No cal incloure la pàgina actual: el seu títol és just a sota.",
      ] },
      { type: 'html', html: "Si has de mostrar la pàgina actual, posa-la al final sense enllaç i amb <code>aria-current=\"page\"</code> al seu <code>li</code>." },
      { type: 'html', html: "A les pantalles estretes, els elements passen a la línia següent. Si la ruta és llarga, afegeix <code>es-breadcrumbs--collapse-on-mobile</code> al <code>nav</code>: al mòbil només es veuran el primer i l'últim element." },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'html', html: "És un element <code>nav</code> amb <code>aria-label</code>, així apareix com a zona de navegació amb nom propi. Els elements van en una llista ordenada (<code>ol</code>), i els lectors de pantalla n'anuncien el nombre." },
      { type: 'list', items: [
        "Les fletxes que separen els elements són decoratives i no es llegeixen.",
        "Quan un enllaç rep el focus, es ressalta en groc, com la resta d'enllaços.",
      ] },
    ],
  },
};
