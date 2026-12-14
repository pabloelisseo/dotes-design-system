import type { ComponentDoc } from '../../lib/components';

type L = { service: string; nav: string; current: [string, string]; others: [string, string, string][] };
const header = (l: L) => `<header class="es-header">
  <div class="es-header__container">
    <a class="es-header__identity" href="#">
      <span class="es-header__lockup">
        <img class="es-header__escudo" src="/escudo.png" alt="" width="64" height="85">
        <span class="es-header__wordmark" lang="es">GOBIERNO<br>DE ESPAÑA</span>
      </span>
      <span class="es-header__flag" aria-hidden="true"></span>
      <span class="es-header__service">${l.service}</span>
    </a>
    <nav class="es-header__languages" aria-label="${l.nav}">
      <ul class="es-header__language-list">
        <li><span class="es-header__language-current" lang="${l.current[0]}" aria-current="true">${l.current[1]}</span></li>
${l.others.map(([code, name]) => `        <li><a class="es-header__language-link" href="#" hreflang="${code}" lang="${code}">${name}</a></li>`).join('\n')}
      </ul>
    </nav>
  </div>
</header>`;

const simple = (service: string) => `<header class="es-header">
  <div class="es-header__container">
    <a class="es-header__identity" href="#">
      <span class="es-header__lockup">
        <img class="es-header__escudo" src="/escudo.png" alt="" width="64" height="85">
        <span class="es-header__wordmark" lang="es">GOBIERNO<br>DE ESPAÑA</span>
      </span>
      <span class="es-header__flag" aria-hidden="true"></span>
      <span class="es-header__service">${service}</span>
    </a>
  </div>
</header>`;

const withBanner = { es: 'Cabecera y aviso de fase', en: 'Header and phase banner', ca: 'Capçalera i avís de fase' };
const structure = (lang: 'es' | 'en' | 'ca') => `<header>
  <div class="es-header">…</div>
  <div class="…"><!-- ${{ es: 'tu contenedor de página', en: 'your page container', ca: 'el teu contenidor de pàgina' }[lang]} -->
    <div class="es-phase-banner">…</div>
  </div>
</header>`;

export const component: ComponentDoc = {
  id: 'header',
  version: '0.1.0',
  penpot: ['Header', 'Escudo'],
  slugs: { es: 'cabecera', en: 'header', ca: 'capcalera' },
  name: { es: 'Cabecera', en: 'Header', ca: 'Capçalera' },
  description: {
    es: 'Usa la cabecera para mostrar que el servicio es del Gobierno de España y cómo se llama.',
    en: 'Use the header to show that the service belongs to the Government of Spain and what it is called.',
    ca: "Fes servir la capçalera per mostrar que el servei és del Govern d'Espanya i com es diu.",
  },
  tokens: [
    'border.width.thick', 'color.action.primary.bg', 'color.surface.default', 'color.text.primary',
    'color.link.default', 'color.link.hover', 'color.link.focus-bg', 'color.link.focus-text',
    'color.red.700', 'color.yellow.flag', 'spacing.3', 'spacing.4', 'spacing.5', 'spacing.6',
    'font.family.base', 'font.size.md', 'font.size.lg', 'font.weight.bold', 'focus.ring-width',
  ],
  body: {
    es: [
      { type: 'example', id: 'header-default', html: header({ service: 'Cita previa', nav: 'Elegir idioma', current: ['es', 'Español'], others: [['en', 'English'], ['ca', 'Català']] }) },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'En todas las páginas de un servicio de la Administración General del Estado.' },
        dont: { title: 'Cuándo no usarlo', text: 'No añadas otros logotipos ni menús dentro de la cabecera. Si necesitas navegación, va debajo.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'A la izquierda va la identidad: el escudo con «GOBIERNO DE ESPAÑA», la bandera como separador y el nombre del servicio.',
        'Toda la identidad es un solo enlace a la página de inicio del servicio.',
        'A la derecha va el selector de idioma. Cada idioma enlaza a la misma página en ese idioma, no a la portada.',
        'Una línea azul de 4 px cierra la cabecera por abajo.',
        'La cabecera se adapta a su propio ancho: cuando no cabe, el selector de idioma baja debajo de la identidad; en pantallas estrechas se oculta la bandera y el nombre del servicio pasa a su propia línea.',
      ] },
      { type: 'h3', text: 'Sin selector de idioma' },
      { type: 'p', text: 'Si el servicio solo está en un idioma, quita el elemento nav.' },
      { type: 'example', id: 'header-simple', html: simple('Cita previa') },
      { type: 'h3', text: withBanner.es },
      { type: 'p', text: 'Si pones un aviso de fase justo debajo, envuelve los dos en un <header> y usa <div class="es-header"> para la cabecera. Así el aviso queda debajo de la línea azul y dentro de la zona de cabecera.' },
      { type: 'code', label: withBanner.es, code: structure('es') },
      { type: 'h2', text: 'El escudo' },
      { type: 'p', text: 'El escudo es el modelo oficial del RD 2964/1981, tomado de Penpot como PNG de 256 px. Va arriba en un marco de 64 × 85 px. Es provisional: antes de producción hay que cambiarlo por el archivo vectorial del portal de imagen institucional de la AGE. Como el texto «GOBIERNO DE ESPAÑA» ya va al lado, la imagen lleva alt="" para no repetirlo.' },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'Usa <header> fuera de <main> para que sea el punto de referencia «banner» de la página.',
        'El selector de idioma es un <nav> con un nombre accesible. Si la página tiene más de un <nav>, cada uno necesita un nombre distinto.',
        'Marca el idioma actual con aria-current="true" y cada opción con lang y hreflang, para que se pronuncie bien.',
        'Escribe el nombre de cada idioma en ese idioma: «English», «Català».',
        'La bandera es decorativa y lleva aria-hidden="true".',
      ] },
    ],
    en: [
      { type: 'example', id: 'header-default', html: header({ service: 'Book an appointment', nav: 'Choose language', current: ['en', 'English'], others: [['es', 'Español'], ['ca', 'Català']] }) },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'On every page of a service of the Spanish central government.' },
        dont: { title: 'When not to use this component', text: 'Do not add other logos or menus inside the header. If you need navigation, put it underneath.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'The identity goes on the left: the coat of arms with “GOBIERNO DE ESPAÑA”, the flag as a separator and the service name.',
        'The whole identity is one link to the service’s home page.',
        'The language switcher goes on the right. Each language links to the same page in that language, not to the home page.',
        'A 4px blue line closes the header at the bottom.',
        'The header adapts to its own width: when it does not fit, the language switcher drops below the identity; on narrow screens the flag hides and the service name takes its own line.',
      ] },
      { type: 'h3', text: 'Without a language switcher' },
      { type: 'p', text: 'If the service is only in one language, remove the nav element.' },
      { type: 'example', id: 'header-simple', html: simple('Book an appointment') },
      { type: 'h3', text: withBanner.en },
      { type: 'p', text: 'If you put a phase banner straight underneath, wrap both in a <header> and use <div class="es-header"> for the header. That way the banner sits below the blue line and inside the header area.' },
      { type: 'code', label: withBanner.en, code: structure('en') },
      { type: 'h2', text: 'The coat of arms' },
      { type: 'p', text: 'The coat of arms is the official design from RD 2964/1981, taken from Penpot as a 256px PNG. It sits at the top of a 64 × 85px frame. It is provisional: before production, replace it with the vector file from the AGE institutional identity portal. Since “GOBIERNO DE ESPAÑA” is written next to it, the image has alt="" so it is not read twice.' },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'Use <header> outside <main> so it becomes the page’s “banner” landmark.',
        'The language switcher is a <nav> with an accessible name. If the page has more than one <nav>, each needs a different name.',
        'Mark the current language with aria-current="true" and each option with lang and hreflang, so it is pronounced correctly.',
        'Write each language’s name in that language: “Español”, “Català”.',
        'The flag is decorative and has aria-hidden="true".',
      ] },
    ],
    ca: [
      { type: 'example', id: 'header-default', html: header({ service: 'Cita prèvia', nav: "Tria l'idioma", current: ['ca', 'Català'], others: [['es', 'Español'], ['en', 'English']] }) },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: "A totes les pàgines d'un servei de l'Administració General de l'Estat." },
        dont: { title: 'Quan no fer-lo servir', text: 'No hi afegeixis altres logotips ni menús. Si necessites navegació, va a sota.' } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        "A l'esquerra hi ha la identitat: l'escut amb «GOBIERNO DE ESPAÑA», la bandera com a separador i el nom del servei.",
        "Tota la identitat és un sol enllaç a la pàgina d'inici del servei.",
        "A la dreta hi ha el selector d'idioma. Cada idioma enllaça a la mateixa pàgina en aquell idioma, no a la portada.",
        'Una línia blava de 4 px tanca la capçalera per sota.',
        "La capçalera s'adapta a la seva pròpia amplada: quan no hi cap, el selector d'idioma baixa a sota de la identitat; en pantalles estretes s'amaga la bandera i el nom del servei passa a la seva pròpia línia.",
      ] },
      { type: 'h3', text: "Sense selector d'idioma" },
      { type: 'p', text: "Si el servei només és en un idioma, treu l'element nav." },
      { type: 'example', id: 'header-simple', html: simple('Cita prèvia') },
      { type: 'h3', text: withBanner.ca },
      { type: 'p', text: "Si poses un avís de fase just a sota, embolcalla tots dos en un <header> i fes servir <div class=\"es-header\"> per a la capçalera. Així l'avís queda sota la línia blava i dins de la zona de capçalera." },
      { type: 'code', label: withBanner.ca, code: structure('ca') },
      { type: 'h2', text: "L'escut" },
      { type: 'p', text: "L'escut és el model oficial del RD 2964/1981, pres de Penpot com a PNG de 256 px. Va a dalt en un marc de 64 × 85 px. És provisional: abans de producció cal canviar-lo pel fitxer vectorial del portal d'imatge institucional de l'AGE. Com que el text «GOBIERNO DE ESPAÑA» ja hi és al costat, la imatge porta alt=\"\" perquè no es llegeixi dues vegades." },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        'Fes servir <header> fora de <main> perquè sigui el punt de referència «banner» de la pàgina.',
        "El selector d'idioma és un <nav> amb un nom accessible. Si la pàgina té més d'un <nav>, cadascun necessita un nom diferent.",
        "Marca l'idioma actual amb aria-current=\"true\" i cada opció amb lang i hreflang, perquè es pronunciï bé.",
        'Escriu el nom de cada idioma en aquell idioma: «Español», «English».',
        'La bandera és decorativa i porta aria-hidden="true".',
      ] },
    ],
  },
};
