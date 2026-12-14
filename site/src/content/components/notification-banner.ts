import type { ComponentDoc } from '../../lib/components';

const info = (title: string, text: string) => `<es-notification-banner class="es-notification-banner" role="region" aria-labelledby="notification-banner-info-title">
  <div class="es-notification-banner__header">
    <h2 class="es-notification-banner__title" id="notification-banner-info-title">${title}</h2>
  </div>
  <div class="es-notification-banner__content">
    <p><strong>${text}</strong></p>
  </div>
</es-notification-banner>`;

const success = (title: string, heading: string, text: string) => `<es-notification-banner class="es-notification-banner es-notification-banner--success" role="alert" aria-labelledby="notification-banner-success-title" data-disable-auto-focus="true">
  <div class="es-notification-banner__header">
    <h2 class="es-notification-banner__title" id="notification-banner-success-title">${title}</h2>
  </div>
  <div class="es-notification-banner__content">
    <h3 class="es-notification-banner__heading">${heading}</h3>
    <p>${text}</p>
  </div>
</es-notification-banner>`;

export const component: ComponentDoc = {
  id: 'notification-banner',
  version: '0.1.0',
  penpot: ['Notification banner'],
  slugs: { es: 'banner-de-notificacion', en: 'notification-banner', ca: 'baner-de-notificacio' },
  name: { es: 'Banner de notificación', en: 'Notification banner', ca: 'Bàner de notificació' },
  description: {
    es: 'Usa el banner de notificación para avisar de algo que afecta a todo el servicio o para confirmar que una acción ha salido bien.',
    en: 'Use a notification banner to tell people about something that affects the whole service, or to confirm that an action worked.',
    ca: "Fes servir el bàner de notificació per avisar d'una cosa que afecta tot el servei o per confirmar que una acció ha anat bé.",
  },
  tokens: [
    'color.feedback.info', 'color.feedback.success', 'accent.border-width', 'color.text.primary', 'color.text.inverse',
    'color.surface.default', 'font.family.base', 'font.size.md', 'font.size.lg', 'font.weight.bold',
    'spacing.1', 'spacing.2', 'spacing.4', 'spacing.6', 'focus.ring-width', 'color.focus.ring', 'color.focus.gap',
    'border.width.default', 'border.width.thin',
  ],
  body: {
    es: [
      { type: 'example', id: 'notification-banner-info', label: 'Informativo', html: info('Importante', 'El plazo para presentar la solicitud termina el 30 de junio.') },
      { type: 'example', id: 'notification-banner-success', label: 'Correcto', html: success('Correcto', 'Tu cita se ha confirmado', 'Te hemos enviado un correo con el justificante.') },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Para algo que afecta a todas las personas que usan el servicio, como un cierre por mantenimiento. También para confirmar una acción que la persona acaba de hacer.' },
        dont: { title: 'Cuándo no usarlo', text: 'No lo uses para errores de un formulario: usa el resumen de errores. No pongas más de uno por página ni lo uses para información que no es urgente.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Ponlo al principio del contenido principal, antes del título de la página.',
        'Hay dos tipos. Informativo, en azul, para avisos generales. Correcto, en verde, para confirmar una acción.',
        'El título del banner es corto, como «Importante» o «Correcto». El mensaje va debajo.',
        'En el tipo correcto, usa un encabezado para el resultado y un párrafo para lo que pasa después.',
        'Escribe poco. Si hay que explicar más, enlaza a otra página.',
      ] },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'html', html: 'El tipo informativo usa <code>role="region"</code> y <code>aria-labelledby</code> con el id del título. Así aparece con nombre en la lista de zonas de la página.' },
      { type: 'html', html: 'El tipo correcto usa <code>role="alert"</code>. Con el JavaScript de @es/frontend, recibe el foco al cargar la página: el lector de pantalla lo anuncia y quien usa el teclado empieza desde ahí. Sin JavaScript se ve igual, pero no recibe el foco.' },
      { type: 'html', html: 'Para desactivar el foco automático, añade <code>data-disable-auto-focus="true"</code>. En esta página lo hacemos para que no salte al cargar. En tu servicio, quítalo.' },
      { type: 'p', text: 'El título es un h2. Cambia el nivel si la estructura de tu página lo pide.' },
    ],
    en: [
      { type: 'example', id: 'notification-banner-info', label: 'Information', html: info('Important', 'The deadline to apply is 30 June.') },
      { type: 'example', id: 'notification-banner-success', label: 'Success', html: success('Success', 'Your appointment is confirmed', 'We have sent you an email with the receipt.') },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'For something that affects everyone using the service, such as downtime for maintenance. Also to confirm an action the person has just taken.' },
        dont: { title: 'When not to use this component', text: 'Do not use it for form errors: use an error summary. Do not show more than one per page, or use it for information that is not urgent.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'Put it at the top of the main content, before the page heading.',
        'There are two types. Information, in blue, for general notices. Success, in green, to confirm an action.',
        'Keep the banner title short, like “Important” or “Success”. The message goes below it.',
        'In a success banner, use a heading for the outcome and a paragraph for what happens next.',
        'Keep it brief. If you need to explain more, link to another page.',
      ] },
      { type: 'h2', text: 'Accessibility' },
      { type: 'html', html: 'The information type uses <code>role="region"</code> and <code>aria-labelledby</code> pointing at the title. This gives it a name in the list of page landmarks.' },
      { type: 'html', html: 'The success type uses <code>role="alert"</code>. With the @es/frontend JavaScript, it gets focus when the page loads: screen readers announce it and keyboard users start from there. Without JavaScript it looks the same, but does not get focus.' },
      { type: 'html', html: 'To turn off the automatic focus, add <code>data-disable-auto-focus="true"</code>. We do this on this page so it does not jump when it loads. Remove it in your service.' },
      { type: 'p', text: 'The title is an h2. Change the level if your page structure needs it.' },
    ],
    ca: [
      { type: 'example', id: 'notification-banner-info', label: 'Informatiu', html: info('Important', 'El termini per presentar la sol·licitud acaba el 30 de juny.') },
      { type: 'example', id: 'notification-banner-success', label: 'Correcte', html: success('Correcte', "La teva cita s'ha confirmat", "T'hem enviat un correu amb el justificant.") },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: "Per a una cosa que afecta totes les persones que fan servir el servei, com un tancament per manteniment. També per confirmar una acció que la persona acaba de fer." },
        dont: { title: 'Quan no fer-lo servir', text: "No el facis servir per als errors d'un formulari: fes servir el resum d'errors. No en posis més d'un per pàgina ni el facis servir per a informació que no és urgent." } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        'Posa-ho al principi del contingut principal, abans del títol de la pàgina.',
        "Hi ha dos tipus. Informatiu, en blau, per a avisos generals. Correcte, en verd, per confirmar una acció.",
        'El títol del bàner és curt, com «Important» o «Correcte». El missatge va a sota.',
        "En el tipus correcte, fes servir un encapçalament per al resultat i un paràgraf per al que passa després.",
        "Escriu poc. Si cal explicar més, enllaça a una altra pàgina.",
      ] },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'html', html: "El tipus informatiu fa servir <code>role=\"region\"</code> i <code>aria-labelledby</code> amb l'id del títol. Així apareix amb nom a la llista de zones de la pàgina." },
      { type: 'html', html: "El tipus correcte fa servir <code>role=\"alert\"</code>. Amb el JavaScript d'@es/frontend, rep el focus quan es carrega la pàgina: el lector de pantalla l'anuncia i qui fa servir el teclat comença des d'allà. Sense JavaScript es veu igual, però no rep el focus." },
      { type: 'html', html: "Per desactivar el focus automàtic, afegeix <code>data-disable-auto-focus=\"true\"</code>. En aquesta pàgina ho fem perquè no salti en carregar-se. Al teu servei, treu-ho." },
      { type: 'p', text: "El títol és un h2. Canvia'n el nivell si l'estructura de la pàgina ho demana." },
    ],
  },
};
