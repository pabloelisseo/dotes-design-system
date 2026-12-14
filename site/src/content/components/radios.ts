import type { ComponentDoc } from '../../lib/components';

const t = {
  es: {
    legend: '¿Cómo quieres que te atendamos?',
    options: ['Presencial', 'Por teléfono', 'Por videollamada'],
    error: 'Error: Selecciona cómo quieres que te atendamos',
  },
  en: {
    legend: 'How would you like us to see you?',
    options: ['In person', 'By phone', 'By video call'],
    error: 'Error: Select how you would like us to see you',
  },
  ca: {
    legend: 'Com vols que t’atenguem?',
    options: ['Presencial', 'Per telèfon', 'Per videotrucada'],
    error: 'Error: Selecciona com vols que t’atenguem',
  },
};
type L = keyof typeof t;
const values = ['presencial', 'telefono', 'videollamada'];

const items = (l: L, prefix: string, checked: number | null) => t[l].options.map((label, i) => {
  const id = i === 0 ? prefix : `${prefix}-${i + 1}`;
  return `      <div class="es-radios__item">
        <input class="es-radios__input" id="${id}" name="${prefix}" type="radio" value="${values[i]}"${checked === i ? ' checked' : ''}>
        <label class="es-radios__label" for="${id}">${label}</label>
      </div>`;
}).join('\n');

const exDefault = (l: L) => `<div class="es-form-group">
  <fieldset class="es-fieldset">
    <legend class="es-fieldset__legend">${t[l].legend}</legend>
    <div class="es-radios">
${items(l, 'radios-channel', null)}
    </div>
  </fieldset>
</div>`;

const exError = (l: L) => `<div class="es-form-group es-form-group--error">
  <fieldset class="es-fieldset" aria-describedby="radios-channel-err-error">
    <legend class="es-fieldset__legend">${t[l].legend}</legend>
    <p class="es-error-message" id="radios-channel-err-error">${t[l].error}</p>
    <div class="es-radios">
${items(l, 'radios-channel-err', null)}
    </div>
  </fieldset>
</div>`;

const headingCode = `<fieldset class="es-fieldset">
  <legend class="es-fieldset__legend">
    <h1 class="es-fieldset__heading">…</h1>
  </legend>
  …
</fieldset>`;

export const component: ComponentDoc = {
  id: 'radios',
  version: '0.1.0',
  penpot: ['Radio', 'Radios'],
  slugs: { es: 'botones-de-opcion', en: 'radios', ca: 'botons-d-opcio' },
  name: { es: 'Botones de opción', en: 'Radios', ca: "Botons d'opció" },
  description: {
    es: 'Usa los botones de opción cuando la persona debe elegir una sola respuesta de una lista corta.',
    en: 'Use radios when people must choose only one answer from a short list.',
    ca: "Fes servir els botons d'opció quan la persona ha de triar una sola resposta d'una llista curta.",
  },
  tokens: [
    'input.border-width', 'color.border.input', 'color.surface.default', 'color.text.primary',
    'color.focus.ring', 'focus.ring-width', 'spacing.1', 'spacing.3',
    'font.family.base', 'font.size.md', 'font.weight.regular',
  ],
  body: {
    es: [
      { type: 'example', id: 'radios-ex-default', html: exDefault('es') },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Cuando solo se puede elegir una opción y hay pocas, de modo que se pueden mostrar todas.' },
        dont: { title: 'Cuándo no usarlo', text: 'Si se pueden elegir varias, usa casillas. Si es una sola pregunta de sí o no que la persona confirma, valora una casilla.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Agrupa las opciones en un fieldset. La pregunta va en el legend.',
        'Todas las opciones comparten el mismo name y cada una tiene su id y su label.',
        'Pon las opciones en un orden lógico: la más habitual primero o por orden alfabético.',
        'No preselecciones ninguna opción: la persona podría enviarla sin darse cuenta.',
        'Si no hay una opción que encaje para todos, añade una al final, como «Otra» o «Ninguna de las anteriores».',
        'Cada opción ocupa 32 px de alto, y se puede pulsar en el círculo o en el texto.',
      ] },
      { type: 'h3', text: 'Si es la única pregunta de la página' },
      { type: 'p', text: 'Pon el título de la página dentro del legend para que no se repita la pregunta.' },
      { type: 'code', label: 'Legend como título de página', code: headingCode },
      { type: 'h2', text: 'Mensajes de error' },
      { type: 'p', text: 'Marca el grupo con es-form-group--error y pon el mensaje con «Error:» debajo del legend. Enlaza el mensaje al fieldset con aria-describedby. En el resumen de errores, enlaza a la primera opción.' },
      { type: 'example', id: 'radios-ex-error', html: exError('es') },
      { type: 'list', items: [
        'Si no ha elegido nada: «Selecciona cómo quieres que te atendamos».',
      ] },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'Son botones de opción nativos, solo cambia su aspecto. Los lectores de pantalla anuncian la pregunta, la opción y su posición.',
        'Con el teclado, Tab entra en el grupo y las flechas cambian de opción.',
        'El foco es un anillo oscuro de 3 px alrededor del círculo.',
        'El círculo y el punto se dibujan con bordes, así se ven también en el modo de alto contraste de Windows.',
      ] },
    ],
    en: [
      { type: 'example', id: 'radios-ex-default', html: exDefault('en') },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'When people can choose only one option and there are few enough to show them all.' },
        dont: { title: 'When not to use this component', text: 'If people can choose more than one, use checkboxes. For a single yes or no that people confirm, consider a checkbox.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'Group the options in a fieldset. The question goes in the legend.',
        'All options share the same name, and each has its own id and label.',
        'Order the options logically: the most common first, or alphabetically.',
        'Do not preselect an option: people might submit it without noticing.',
        'If no option fits everyone, add one at the end, such as "Other" or "None of these".',
        'Each option is 32px tall, and people can click the circle or the text.',
      ] },
      { type: 'h3', text: 'If it is the only question on the page' },
      { type: 'p', text: 'Put the page heading inside the legend so the question is not repeated.' },
      { type: 'code', label: 'Legend as page heading', code: headingCode },
      { type: 'h2', text: 'Error messages' },
      { type: 'p', text: 'Mark the group with es-form-group--error and put the message starting with "Error:" below the legend. Link the message to the fieldset with aria-describedby. In the error summary, link to the first option.' },
      { type: 'example', id: 'radios-ex-error', html: exError('en') },
      { type: 'list', items: [
        'If nothing was chosen: "Select how you would like us to see you".',
      ] },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'They are native radio buttons with a different look. Screen readers announce the question, the option and its position.',
        'With a keyboard, Tab moves into the group and arrow keys change the option.',
        'Focus is a 3px dark ring around the circle.',
        'The circle and dot are drawn with borders, so they also show in Windows high contrast mode.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'radios-ex-default', html: exDefault('ca') },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: "Quan només es pot triar una opció i n'hi ha poques, de manera que es poden mostrar totes." },
        dont: { title: 'Quan no fer-lo servir', text: "Si se'n poden triar diverses, fes servir caselles. Si és una sola pregunta de sí o no que la persona confirma, valora una casella." } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        'Agrupa les opcions en un fieldset. La pregunta va al legend.',
        "Totes les opcions comparteixen el mateix name i cadascuna té el seu id i la seva label.",
        "Posa les opcions en un ordre lògic: la més habitual primer o per ordre alfabètic.",
        "No preseleccionis cap opció: la persona la podria enviar sense adonar-se'n.",
        "Si no hi ha cap opció que encaixi per a tothom, afegeix-ne una al final, com «Una altra» o «Cap de les anteriors».",
        'Cada opció fa 32 px d’alçada, i es pot prémer el cercle o el text.',
      ] },
      { type: 'h3', text: 'Si és l’única pregunta de la pàgina' },
      { type: 'p', text: 'Posa el títol de la pàgina dins del legend perquè no es repeteixi la pregunta.' },
      { type: 'code', label: 'Legend com a títol de pàgina', code: headingCode },
      { type: 'h2', text: "Missatges d'error" },
      { type: 'p', text: "Marca el grup amb es-form-group--error i posa el missatge amb «Error:» a sota del legend. Enllaça el missatge al fieldset amb aria-describedby. Al resum d'errors, enllaça a la primera opció." },
      { type: 'example', id: 'radios-ex-error', html: exError('ca') },
      { type: 'list', items: [
        'Si no ha triat res: «Selecciona com vols que t’atenguem».',
      ] },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        "Són botons d'opció natius; només canvia l'aspecte. Els lectors de pantalla anuncien la pregunta, l'opció i la seva posició.",
        "Amb el teclat, Tab entra al grup i les fletxes canvien d'opció.",
        'El focus és un anell fosc de 3 px al voltant del cercle.',
        "El cercle i el punt es dibuixen amb vores; així també es veuen en el mode d'alt contrast de Windows.",
      ] },
    ],
  },
};
