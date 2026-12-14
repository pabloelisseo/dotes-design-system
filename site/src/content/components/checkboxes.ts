import type { ComponentDoc } from '../../lib/components';

const t = {
  es: {
    legend: '¿Cómo quieres recibir avisos?',
    hint: 'Selecciona todas las opciones que correspondan.',
    options: ['Correo electrónico', 'SMS', 'Carta postal'],
    error: 'Error: Selecciona cómo quieres recibir avisos',
    single: 'Acepto que me envíen avisos sobre el estado de mi trámite',
  },
  en: {
    legend: 'How would you like to get updates?',
    hint: 'Select all that apply.',
    options: ['Email', 'Text message', 'Post'],
    error: 'Error: Select how you would like to get updates',
    single: 'I agree to get updates about the progress of my application',
  },
  ca: {
    legend: 'Com vols rebre avisos?',
    hint: 'Selecciona totes les opcions que corresponguin.',
    options: ['Correu electrònic', 'SMS', 'Carta postal'],
    error: 'Error: Selecciona com vols rebre avisos',
    single: "Accepto que m'enviïn avisos sobre l'estat del meu tràmit",
  },
};
type L = keyof typeof t;
const values = ['email', 'sms', 'carta'];

const items = (l: L, prefix: string) => t[l].options.map((label, i) => {
  const id = i === 0 ? prefix : `${prefix}-${i + 1}`;
  return `      <div class="es-checkboxes__item">
        <input class="es-checkboxes__input" id="${id}" name="${prefix}" type="checkbox" value="${values[i]}">
        <label class="es-checkboxes__label" for="${id}">${label}</label>
      </div>`;
}).join('\n');

const exDefault = (l: L) => `<div class="es-form-group">
  <fieldset class="es-fieldset" aria-describedby="checkboxes-updates-hint">
    <legend class="es-fieldset__legend">${t[l].legend}</legend>
    <div class="es-hint" id="checkboxes-updates-hint">${t[l].hint}</div>
    <div class="es-checkboxes">
${items(l, 'checkboxes-updates')}
    </div>
  </fieldset>
</div>`;

const exSingle = (l: L) => `<div class="es-form-group">
  <div class="es-checkboxes">
    <div class="es-checkboxes__item">
      <input class="es-checkboxes__input" id="checkboxes-consent" name="consentimiento" type="checkbox" value="si">
      <label class="es-checkboxes__label" for="checkboxes-consent">${t[l].single}</label>
    </div>
  </div>
</div>`;

const exError = (l: L) => `<div class="es-form-group es-form-group--error">
  <fieldset class="es-fieldset" aria-describedby="checkboxes-updates-err-hint checkboxes-updates-err-error">
    <legend class="es-fieldset__legend">${t[l].legend}</legend>
    <div class="es-hint" id="checkboxes-updates-err-hint">${t[l].hint}</div>
    <p class="es-error-message" id="checkboxes-updates-err-error">${t[l].error}</p>
    <div class="es-checkboxes">
${items(l, 'checkboxes-updates-err')}
    </div>
  </fieldset>
</div>`;

export const component: ComponentDoc = {
  id: 'checkboxes',
  version: '0.1.0',
  penpot: ['Checkbox', 'Checkboxes'],
  slugs: { es: 'casillas', en: 'checkboxes', ca: 'caselles' },
  name: { es: 'Casillas', en: 'Checkboxes', ca: 'Caselles' },
  description: {
    es: 'Usa las casillas para que la persona elija una o varias opciones de una lista, o para confirmar algo.',
    en: 'Use checkboxes to let people choose one or more options from a list, or to confirm something.',
    ca: 'Fes servir les caselles perquè la persona triï una o diverses opcions d’una llista, o per confirmar alguna cosa.',
  },
  tokens: [
    'input.border-width', 'color.border.input', 'color.surface.default', 'color.text.primary',
    'color.focus.ring', 'focus.ring-width', 'radius.none', 'spacing.1', 'spacing.3',
    'font.family.base', 'font.size.md', 'font.weight.regular',
  ],
  body: {
    es: [
      { type: 'example', id: 'checkboxes-ex-default', html: exDefault('es') },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Cuando se pueden elegir varias opciones, o para que la persona confirme algo con una sola casilla.' },
        dont: { title: 'Cuándo no usarlo', text: 'Si solo se puede elegir una opción, usa botones de opción.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Agrupa las casillas en un fieldset con la pregunta en el legend.',
        'Di en la pista que se pueden marcar varias: «Selecciona todas las opciones que correspondan».',
        'Cada casilla tiene su id y su label. Se puede pulsar en el cuadro o en el texto.',
        'No marques ninguna casilla por defecto.',
        'Ordena las opciones de forma lógica.',
      ] },
      { type: 'h3', text: 'Una sola casilla' },
      { type: 'p', text: 'Para confirmar algo basta una casilla sin fieldset. El texto de la etiqueta debe decir exactamente lo que se acepta.' },
      { type: 'example', id: 'checkboxes-ex-single', html: exSingle('es') },
      { type: 'h2', text: 'Mensajes de error' },
      { type: 'p', text: 'Marca el grupo con es-form-group--error y pon el mensaje con «Error:» después del legend y la pista. Enlaza la pista y el mensaje al fieldset con aria-describedby. En el resumen de errores, enlaza a la primera casilla.' },
      { type: 'example', id: 'checkboxes-ex-error', html: exError('es') },
      { type: 'list', items: [
        'Si hay que marcar al menos una: «Selecciona cómo quieres recibir avisos».',
        'Si es una casilla obligatoria: «Acepta las condiciones para continuar».',
      ] },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'Son casillas nativas, solo cambia su aspecto. La tecla Espacio marca y desmarca.',
        'Cada casilla es una parada del tabulador.',
        'El foco es un anillo oscuro de 3 px alrededor del cuadro.',
        'El cuadro y la marca se dibujan con bordes, así se ven también en el modo de alto contraste de Windows.',
      ] },
    ],
    en: [
      { type: 'example', id: 'checkboxes-ex-default', html: exDefault('en') },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'When people can choose more than one option, or to let people confirm something with a single checkbox.' },
        dont: { title: 'When not to use this component', text: 'If people can only choose one option, use radios.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'Group the checkboxes in a fieldset with the question in the legend.',
        'Say in the hint that people can choose more than one: "Select all that apply".',
        'Each checkbox has its own id and label. People can click the box or the text.',
        'Do not check any box by default.',
        'Order the options logically.',
      ] },
      { type: 'h3', text: 'A single checkbox' },
      { type: 'p', text: 'To confirm something, one checkbox without a fieldset is enough. The label must say exactly what people agree to.' },
      { type: 'example', id: 'checkboxes-ex-single', html: exSingle('en') },
      { type: 'h2', text: 'Error messages' },
      { type: 'p', text: 'Mark the group with es-form-group--error and put the message starting with "Error:" after the legend and hint. Link the hint and message to the fieldset with aria-describedby. In the error summary, link to the first checkbox.' },
      { type: 'example', id: 'checkboxes-ex-error', html: exError('en') },
      { type: 'list', items: [
        'If at least one must be chosen: "Select how you would like to get updates".',
        'If a single checkbox is required: "Accept the conditions to continue".',
      ] },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'They are native checkboxes with a different look. The Space key checks and unchecks them.',
        'Each checkbox is a tab stop.',
        'Focus is a 3px dark ring around the box.',
        'The box and tick are drawn with borders, so they also show in Windows high contrast mode.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'checkboxes-ex-default', html: exDefault('ca') },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: 'Quan es poden triar diverses opcions, o perquè la persona confirmi alguna cosa amb una sola casella.' },
        dont: { title: 'Quan no fer-lo servir', text: "Si només es pot triar una opció, fes servir botons d'opció." } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        'Agrupa les caselles en un fieldset amb la pregunta al legend.',
        "Digues a la pista que se'n poden marcar diverses: «Selecciona totes les opcions que corresponguin».",
        'Cada casella té el seu id i la seva label. Es pot prémer el quadre o el text.',
        'No marquis cap casella per defecte.',
        "Ordena les opcions d'una manera lògica.",
      ] },
      { type: 'h3', text: 'Una sola casella' },
      { type: 'p', text: "Per confirmar alguna cosa n'hi ha prou amb una casella sense fieldset. El text de l'etiqueta ha de dir exactament què s'accepta." },
      { type: 'example', id: 'checkboxes-ex-single', html: exSingle('ca') },
      { type: 'h2', text: "Missatges d'error" },
      { type: 'p', text: "Marca el grup amb es-form-group--error i posa el missatge amb «Error:» després del legend i la pista. Enllaça la pista i el missatge al fieldset amb aria-describedby. Al resum d'errors, enllaça a la primera casella." },
      { type: 'example', id: 'checkboxes-ex-error', html: exError('ca') },
      { type: 'list', items: [
        "Si se n'ha de marcar almenys una: «Selecciona com vols rebre avisos».",
        'Si és una casella obligatòria: «Accepta les condicions per continuar».',
      ] },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        "Són caselles natives; només canvia l'aspecte. La tecla Espai marca i desmarca.",
        'Cada casella és una parada del tabulador.',
        'El focus és un anell fosc de 3 px al voltant del quadre.',
        "El quadre i la marca es dibuixen amb vores; així també es veuen en el mode d'alt contrast de Windows.",
      ] },
    ],
  },
};
