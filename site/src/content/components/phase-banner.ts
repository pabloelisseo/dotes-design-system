import type { ComponentDoc } from '../../lib/components';

const banner = (tag: string, text: string) =>
  `<div class="es-phase-banner">\n  <p class="es-phase-banner__content">\n    <strong class="es-tag es-phase-banner__tag">${tag}</strong>\n    <span class="es-phase-banner__text">${text}</span>\n  </p>\n</div>`;

export const component: ComponentDoc = {
  id: 'phase-banner',
  version: '0.1.0',
  penpot: ['Phase banner', 'Tag'],
  slugs: { es: 'aviso-de-fase', en: 'phase-banner', ca: 'avis-de-fase' },
  name: { es: 'Aviso de fase', en: 'Phase banner', ca: 'Avís de fase' },
  description: {
    es: 'Usa el aviso de fase para indicar que un servicio todavía está en desarrollo y pedir opiniones.',
    en: 'Use a phase banner to show that a service is still being developed and to ask for feedback.',
    ca: "Fes servir l'avís de fase per indicar que un servei encara està en desenvolupament i demanar opinions.",
  },
  tokens: ['color.text.primary', 'spacing.3', 'font.family.base', 'font.size.sm', 'font.weight.regular'],
  body: {
    es: [
      { type: 'example', id: 'phase-banner-beta', html: banner('Beta', 'Este es un servicio nuevo. Tu <a class="es-link" href="#">opinión</a> nos ayudará a mejorarlo.') },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Mientras el servicio esté en fase alfa o beta, en todas sus páginas.' },
        dont: { title: 'Cuándo no usarlo', text: 'No lo uses cuando el servicio ya esté en producción, ni para otros avisos. Para eso, usa el banner de notificación.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Va justo debajo de la cabecera, dentro del contenedor de la página.',
        'Contiene una etiqueta con la fase (Alfa o Beta) y un mensaje corto.',
        'El mensaje debe incluir un enlace para dar una opinión sobre el servicio.',
        'En pantallas estrechas el mensaje pasa a varias líneas y la etiqueta se queda a su lado.',
      ] },
      { type: 'example', id: 'phase-banner-alpha', html: banner('Alfa', 'Este es un servicio en pruebas. <a class="es-link" href="#">Cuéntanos qué te parece</a>.') },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'Colócalo dentro de un punto de referencia, por ejemplo dentro del elemento <header> de la página, para que no quede suelto.',
        'Usa un texto de enlace que diga qué pasa al pulsarlo, no «aquí».',
      ] },
    ],
    en: [
      { type: 'example', id: 'phase-banner-beta', html: banner('Beta', 'This is a new service. Your <a class="es-link" href="#">feedback</a> will help us improve it.') },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'While the service is in alpha or beta, on every page.' },
        dont: { title: 'When not to use this component', text: 'Do not use it once the service is live, or for other messages. Use a notification banner for that.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'It goes straight under the header, inside the page container.',
        'It holds a tag with the phase (Alpha or Beta) and a short message.',
        'The message should include a link to give feedback on the service.',
        'On narrow screens the message wraps and the tag stays beside it.',
      ] },
      { type: 'example', id: 'phase-banner-alpha', html: banner('Alpha', 'This is a trial service. <a class="es-link" href="#">Tell us what you think</a>.') },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'Put it inside a landmark, for example inside the page’s <header> element, so it is not left on its own.',
        'Use link text that says what happens, not “here”.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'phase-banner-beta', html: banner('Beta', 'Aquest és un servei nou. La teva <a class="es-link" href="#">opinió</a> ens ajudarà a millorar-lo.') },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: 'Mentre el servei sigui en fase alfa o beta, a totes les seves pàgines.' },
        dont: { title: 'Quan no fer-lo servir', text: "No el facis servir quan el servei ja estigui en producció, ni per a altres avisos. Per a això, fes servir el bàner de notificació." } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        'Va just a sota de la capçalera, dins del contenidor de la pàgina.',
        'Conté una etiqueta amb la fase (Alfa o Beta) i un missatge curt.',
        "El missatge ha d'incloure un enllaç per donar una opinió sobre el servei.",
        "En pantalles estretes el missatge passa a diverses línies i l'etiqueta es queda al costat.",
      ] },
      { type: 'example', id: 'phase-banner-alpha', html: banner('Alfa', 'Aquest és un servei en proves. <a class="es-link" href="#">Explica’ns què et sembla</a>.') },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        "Col·loca'l dins d'un punt de referència, per exemple dins de l'element <header> de la pàgina, perquè no quedi solt.",
        "Fes servir un text d'enllaç que digui què passa en prémer-lo, no «aquí».",
      ] },
    ],
  },
};
