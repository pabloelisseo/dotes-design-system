import type { ComponentDoc } from '../../lib/components';

const t = {
  es: {
    title: 'Hay un problema',
    phone: 'Número de teléfono', phoneHint: 'Te llamaremos solo para confirmar la cita.',
    phoneError: 'Introduce un número de teléfono de 9 cifras',
    province: 'Provincia', choose: 'Selecciona una provincia', provinceError: 'Selecciona una provincia',
  },
  en: {
    title: 'There is a problem',
    phone: 'Phone number', phoneHint: 'We will only call you to confirm the appointment.',
    phoneError: 'Enter a phone number with 9 digits',
    province: 'Province', choose: 'Select a province', provinceError: 'Select a province',
  },
  ca: {
    title: 'Hi ha un problema',
    phone: 'Número de telèfon', phoneHint: 'Només et trucarem per confirmar la cita.',
    phoneError: 'Introdueix un número de telèfon de 9 xifres',
    province: 'Província', choose: 'Selecciona una província', provinceError: 'Selecciona una província',
  },
};
type L = keyof typeof t;

const ex = (l: L) => `<es-error-summary class="es-error-summary" tabindex="-1" data-autofocus="false">
  <div role="alert">
    <h2 class="es-error-summary__title">${t[l].title}</h2>
    <ul class="es-error-summary__list">
      <li><a href="#error-summary-phone">${t[l].phoneError}</a></li>
      <li><a href="#error-summary-province">${t[l].provinceError}</a></li>
    </ul>
  </div>
</es-error-summary>

<div class="es-form-group es-form-group--error">
  <label class="es-label" for="error-summary-phone">${t[l].phone}</label>
  <div class="es-hint" id="error-summary-phone-hint">${t[l].phoneHint}</div>
  <p class="es-error-message" id="error-summary-phone-error">Error: ${t[l].phoneError}</p>
  <input class="es-input es-input--width-20 es-input--error" id="error-summary-phone" name="telefono" type="tel"
    autocomplete="tel" value="1234567" aria-describedby="error-summary-phone-hint error-summary-phone-error">
</div>

<div class="es-form-group es-form-group--error">
  <label class="es-label" for="error-summary-province">${t[l].province}</label>
  <p class="es-error-message" id="error-summary-province-error">Error: ${t[l].provinceError}</p>
  <select class="es-select es-select--error" id="error-summary-province" name="provincia"
    aria-describedby="error-summary-province-error">
    <option value="">${t[l].choose}</option>
    <option value="08">Barcelona</option>
    <option value="28">Madrid</option>
    <option value="41">Sevilla</option>
  </select>
</div>`;

export const component: ComponentDoc = {
  id: 'error-summary',
  version: '0.1.0',
  penpot: ['Error summary'],
  slugs: { es: 'resumen-de-errores', en: 'error-summary', ca: 'resum-d-errors' },
  name: { es: 'Resumen de errores', en: 'Error summary', ca: "Resum d'errors" },
  description: {
    es: 'Usa el resumen de errores al principio de la página para decir qué hay que corregir en un formulario y llevar a cada campo.',
    en: 'Use an error summary at the top of the page to say what needs fixing in a form and take people to each field.',
    ca: "Fes servir el resum d'errors al principi de la pàgina per dir què cal corregir en un formulari i portar a cada camp.",
  },
  tokens: [
    'border.width.thick', 'color.feedback.error', 'color.surface.default', 'color.text.primary',
    'color.focus.ring', 'focus.ring-width', 'color.link.focus-bg', 'color.link.focus-text',
    'spacing.2', 'spacing.4', 'spacing.5', 'spacing.6',
    'font.family.base', 'font.size.md', 'font.size.xl', 'font.weight.bold',
  ],
  body: {
    es: [
      { type: 'example', id: 'error-summary-ex-default', html: ex('es') },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Siempre que, al enviar un formulario, haya algún error de validación. Aunque solo haya uno.' },
        dont: { title: 'Cuándo no usarlo', text: 'No lo uses para avisos generales o problemas del servicio. Tampoco lo muestres antes de que la persona envíe el formulario.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Ponlo al principio del contenido principal, encima del título de la página.',
        'Añade «Error: » al principio del título de la página (<title>), para que se sepa al cargarla.',
        'Lista un enlace por error, en el mismo orden que los campos del formulario.',
        'El texto de cada enlace es el mismo que el mensaje junto al campo, sin el prefijo «Error:».',
        'Cada enlace apunta al id del campo. En botones de opción y casillas, al id de la primera opción.',
      ] },
      { type: 'h3', text: 'Con JavaScript' },
      { type: 'list', items: [
        'Al cargar la página, el resumen recibe el foco. Así los lectores de pantalla lo anuncian y el teclado empieza desde él.',
        'Al pulsar un enlace, el foco va al campo y la página se desplaza hasta su etiqueta o su legend, para que se vea la pregunta.',
        'Sin JavaScript, el resumen se muestra igual y los enlaces saltan al campo.',
      ] },
      { type: 'html', html: 'En esta página usamos <code>data-autofocus="false"</code> para que el foco no salte al ejemplo. No lo pongas en tu servicio.' },
      { type: 'h2', text: 'Mensajes de error' },
      { type: 'list', items: [
        'Usa «Hay un problema» como título.',
        'Escribe cada error como una instrucción clara y corta: «Introduce un número de teléfono de 9 cifras», no «Teléfono no válido».',
        'No culpes a la persona ni uses palabras técnicas.',
      ] },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'Tiene tabindex="-1" para poder recibir el foco sin entrar en el orden del tabulador.',
        'El contenido está dentro de role="alert".',
        'El borde rojo se acompaña de un título y de enlaces que explican cada error, así no depende del color.',
        'Los enlaces tienen el mismo foco amarillo que el resto de enlaces.',
      ] },
    ],
    en: [
      { type: 'example', id: 'error-summary-ex-default', html: ex('en') },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'Whenever there is a validation error after submitting a form. Even if there is only one.' },
        dont: { title: 'When not to use this component', text: 'Do not use it for general notices or service problems. Do not show it before people submit the form.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'Put it at the top of the main content, above the page heading.',
        'Add "Error: " to the start of the page title (<title>), so people know as soon as the page loads.',
        'List one link per error, in the same order as the form fields.',
        'Each link uses the same text as the message next to the field, without the "Error:" prefix.',
        'Each link points to the field id. For radios and checkboxes, to the id of the first option.',
      ] },
      { type: 'h3', text: 'With JavaScript' },
      { type: 'list', items: [
        'When the page loads, the summary gets focus. Screen readers announce it and keyboard users start from it.',
        'When people click a link, focus moves to the field and the page scrolls to its label or legend, so the question is visible.',
        'Without JavaScript, the summary still shows and the links still jump to the field.',
      ] },
      { type: 'html', html: 'On this page we use <code>data-autofocus="false"</code> so focus does not jump to the example. Do not add it in your service.' },
      { type: 'h2', text: 'Error messages' },
      { type: 'list', items: [
        'Use "There is a problem" as the heading.',
        'Write each error as a short, clear instruction: "Enter a phone number with 9 digits", not "Invalid phone".',
        'Do not blame people or use technical words.',
      ] },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'It has tabindex="-1" so it can take focus without joining the tab order.',
        'The content is inside role="alert".',
        'The red border comes with a heading and links that explain each error, so it does not rely on colour.',
        'The links have the same yellow focus style as other links.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'error-summary-ex-default', html: ex('ca') },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: "Sempre que, en enviar un formulari, hi hagi algun error de validació. Encara que només n'hi hagi un." },
        dont: { title: 'Quan no fer-lo servir', text: 'No el facis servir per a avisos generals o problemes del servei. Tampoc el mostris abans que la persona enviï el formulari.' } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        'Posa’l al principi del contingut principal, a sobre del títol de la pàgina.',
        'Afegeix «Error: » al principi del títol de la pàgina (<title>), perquè se sàpiga quan es carrega.',
        "Llista un enllaç per error, en el mateix ordre que els camps del formulari.",
        "El text de cada enllaç és el mateix que el missatge al costat del camp, sense el prefix «Error:».",
        "Cada enllaç apunta a l'id del camp. En botons d'opció i caselles, a l'id de la primera opció.",
      ] },
      { type: 'h3', text: 'Amb JavaScript' },
      { type: 'list', items: [
        'Quan es carrega la pàgina, el resum rep el focus. Així els lectors de pantalla l’anuncien i el teclat comença des d’ell.',
        "En prémer un enllaç, el focus va al camp i la pàgina es desplaça fins a la seva etiqueta o el seu legend, perquè es vegi la pregunta.",
        'Sense JavaScript, el resum es mostra igual i els enllaços salten al camp.',
      ] },
      { type: 'html', html: "En aquesta pàgina fem servir <code>data-autofocus=\"false\"</code> perquè el focus no salti a l'exemple. No el posis al teu servei." },
      { type: 'h2', text: "Missatges d'error" },
      { type: 'list', items: [
        'Fes servir «Hi ha un problema» com a títol.',
        "Escriu cada error com una instrucció clara i curta: «Introdueix un número de telèfon de 9 xifres», no «Telèfon no vàlid».",
        'No culpis la persona ni facis servir paraules tècniques.',
      ] },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        'Té tabindex="-1" per poder rebre el focus sense entrar a l’ordre del tabulador.',
        'El contingut és dins de role="alert".',
        "La vora vermella va acompanyada d'un títol i d'enllaços que expliquen cada error; així no depèn del color.",
        "Els enllaços tenen el mateix focus groc que la resta d'enllaços.",
      ] },
    ],
  },
};
