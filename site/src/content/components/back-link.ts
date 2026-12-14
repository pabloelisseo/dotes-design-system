import type { ComponentDoc } from '../../lib/components';

export const component: ComponentDoc = {
  id: 'back-link',
  version: '0.1.0',
  penpot: ['Back link'],
  slugs: { es: 'enlace-volver', en: 'back-link', ca: 'enllac-enrere' },
  name: { es: 'Enlace para volver', en: 'Back link', ca: 'Enllaç per tornar' },
  description: {
    es: 'Usa el enlace para volver cuando la persona puede necesitar ir al paso anterior de un servicio.',
    en: 'Use a back link when people may need to go to the previous step of a service.',
    ca: "Fes servir l'enllaç per tornar quan la persona pot necessitar anar al pas anterior d'un servei.",
  },
  tokens: [
    'color.text.primary', 'color.text.inverse', 'color.link.focus-bg', 'color.link.focus-text',
    'spacing.2', 'spacing.4', 'font.family.base', 'font.size.md', 'font.weight.regular', 'focus.ring-width', 'border.width.thick',
  ],
  body: {
    es: [
      { type: 'example', id: 'back-link-default', html: '<a href="#" class="es-back-link">Volver</a>' },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'En los pasos de un formulario o de un trámite, para volver al paso anterior sin perder lo que se ha escrito.' },
        dont: { title: 'Cuándo no usarlo', text: 'No lo uses junto a las migas de pan ni en páginas de contenido. Tampoco lo pongas al final del formulario.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Va arriba del todo, antes del título de la página y dentro del contenedor de la página, pero fuera de <main>.',
        'Lleva al paso anterior del servicio. No uses JavaScript para imitar el botón «atrás» del navegador: si alguien llegó desde otro sitio, saldría del servicio.',
        'El texto por defecto es «Volver». Puedes cambiarlo si ayuda a entender adónde lleva.',
        'La flecha está dibujada en CSS y toma el color del texto.',
      ] },
      { type: 'h2', text: 'Sobre fondo oscuro' },
      { type: 'example', id: 'back-link-inverse', inverse: true, html: '<a href="#" class="es-back-link es-back-link--inverse">Volver</a>' },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'Es un enlace normal: se activa con Intro y muestra el foco amarillo, igual que el resto de enlaces.',
        'La flecha es decorativa y los lectores de pantalla no la anuncian.',
        'Ponlo antes de <main> para que el enlace para saltar al contenido lo salte.',
      ] },
    ],
    en: [
      { type: 'example', id: 'back-link-default', html: '<a href="#" class="es-back-link">Back</a>' },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'In the steps of a form or a transaction, to go back to the previous step without losing what was typed.' },
        dont: { title: 'When not to use this component', text: 'Do not use it together with breadcrumbs or on content pages. Do not put it at the end of the form either.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'It goes at the very top, before the page heading, inside the page container but outside <main>.',
        'It takes people to the previous step of the service. Do not use JavaScript to copy the browser’s back button: if someone came from another site, they would leave the service.',
        'The default text is “Back”. You can change it if that helps people understand where it goes.',
        'The arrow is drawn in CSS and takes the text colour.',
      ] },
      { type: 'h2', text: 'On a dark background' },
      { type: 'example', id: 'back-link-inverse', inverse: true, html: '<a href="#" class="es-back-link es-back-link--inverse">Back</a>' },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'It is a normal link: Enter activates it and it shows the yellow focus, like every other link.',
        'The arrow is decorative and screen readers do not announce it.',
        'Put it before <main> so the skip link skips over it.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'back-link-default', html: '<a href="#" class="es-back-link">Enrere</a>' },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: "En els passos d'un formulari o d'un tràmit, per tornar al pas anterior sense perdre el que s'ha escrit." },
        dont: { title: 'Quan no fer-lo servir', text: 'No el facis servir amb les molles de pa ni en pàgines de contingut. Tampoc no el posis al final del formulari.' } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        'Va a dalt de tot, abans del títol de la pàgina i dins del contenidor de la pàgina, però fora de <main>.',
        'Porta al pas anterior del servei. No facis servir JavaScript per imitar el botó «enrere» del navegador: si algú ha arribat des d’un altre lloc, sortiria del servei.',
        'El text per defecte és «Enrere». El pots canviar si ajuda a entendre on porta.',
        'La fletxa està dibuixada en CSS i pren el color del text.',
      ] },
      { type: 'h2', text: 'Sobre fons fosc' },
      { type: 'example', id: 'back-link-inverse', inverse: true, html: '<a href="#" class="es-back-link es-back-link--inverse">Enrere</a>' },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        'És un enllaç normal: s’activa amb Retorn i mostra el focus groc, com la resta d’enllaços.',
        'La fletxa és decorativa i els lectors de pantalla no l’anuncien.',
        'Posa’l abans de <main> perquè l’enllaç per saltar al contingut el salti.',
      ] },
    ],
  },
};
