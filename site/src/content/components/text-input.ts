import type { ComponentDoc } from '../../lib/components';

const t = {
  es: {
    label: 'Número de teléfono',
    hint: 'Te llamaremos solo para confirmar la cita.',
    error: 'Error: Introduce un número de teléfono de 9 cifras',
    postcode: 'Código postal',
  },
  en: {
    label: 'Phone number',
    hint: 'We will only call you to confirm the appointment.',
    error: 'Error: Enter a phone number with 9 digits',
    postcode: 'Postcode',
  },
  ca: {
    label: 'Número de telèfon',
    hint: 'Només et trucarem per confirmar la cita.',
    error: 'Error: Introdueix un número de telèfon de 9 xifres',
    postcode: 'Codi postal',
  },
};
type L = keyof typeof t;

const exDefault = (l: L) => `<div class="es-form-group">
  <label class="es-label" for="text-input-phone">${t[l].label}</label>
  <div class="es-hint" id="text-input-phone-hint">${t[l].hint}</div>
  <input class="es-input es-input--width-20" id="text-input-phone" name="telefono" type="tel"
    autocomplete="tel" aria-describedby="text-input-phone-hint">
</div>`;

const exWidth = (l: L) => `<div class="es-form-group">
  <label class="es-label" for="text-input-postcode">${t[l].postcode}</label>
  <input class="es-input es-input--width-5" id="text-input-postcode" name="codigo-postal" type="text"
    inputmode="numeric" autocomplete="postal-code" spellcheck="false">
</div>`;

const exError = (l: L) => `<div class="es-form-group es-form-group--error">
  <label class="es-label" for="text-input-phone-err">${t[l].label}</label>
  <div class="es-hint" id="text-input-phone-err-hint">${t[l].hint}</div>
  <p class="es-error-message" id="text-input-phone-err-error">${t[l].error}</p>
  <input class="es-input es-input--width-20 es-input--error" id="text-input-phone-err" name="telefono" type="tel"
    autocomplete="tel" value="1234567" aria-describedby="text-input-phone-err-hint text-input-phone-err-error">
</div>`;

export const component: ComponentDoc = {
  id: 'text-input',
  version: '0.1.0',
  penpot: ['Text input'],
  slugs: { es: 'campo-de-texto', en: 'text-input', ca: 'camp-de-text' },
  name: { es: 'Campo de texto', en: 'Text input', ca: 'Camp de text' },
  description: {
    es: 'Usa el campo de texto para pedir una respuesta corta, de una sola línea, como un nombre o un número de teléfono.',
    en: 'Use a text input to ask for a short, single-line answer, such as a name or a phone number.',
    ca: "Fes servir el camp de text per demanar una resposta curta, d'una sola línia, com un nom o un número de telèfon.",
  },
  tokens: [
    'input.border-width', 'color.border.input', 'color.surface.default', 'color.text.primary', 'color.feedback.error',
    'color.focus.ring', 'focus.ring-width', 'radius.none', 'spacing.3',
    'font.family.base', 'font.size.md', 'font.weight.regular',
  ],
  body: {
    es: [
      { type: 'example', id: 'text-input-ex-default', html: exDefault('es') },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Cuando la respuesta cabe en una línea: un nombre, un DNI, un número de teléfono, un correo electrónico.' },
        dont: { title: 'Cuándo no usarlo', text: 'Si la respuesta puede ocupar varias frases, usa un área de texto. Si hay pocas respuestas posibles, usa botones de opción o casillas.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Pon siempre una etiqueta visible encima del campo. No uses el texto de ejemplo (placeholder) como etiqueta: desaparece al escribir.',
        'Añade una pista solo si ayuda a responder. Enlázala al campo con aria-describedby.',
        'Ajusta el ancho a la respuesta esperada. Un campo corto indica que se espera una respuesta corta.',
        'Usa el tipo y el autocompletado adecuados (type="tel", type="email", autocomplete="postal-code"…). Así el móvil muestra el teclado correcto y el navegador puede rellenar los datos.',
        'No bloquees copiar y pegar, ni limites lo que se puede escribir. Acepta espacios y guiones y límpialos al validar.',
      ] },
      { type: 'h3', text: 'Ancho del campo' },
      { type: 'p', text: 'Por defecto ocupa todo el ancho disponible. Para respuestas de longitud conocida usa es-input--width-20, es-input--width-10 o es-input--width-5 (caracteres aproximados).' },
      { type: 'example', id: 'text-input-ex-width', html: exWidth('es') },
      { type: 'h2', text: 'Mensajes de error' },
      { type: 'p', text: 'Si la respuesta no es válida, marca el grupo con es-form-group--error, pon el mensaje entre la pista y el campo y añade es-input--error al campo. El mensaje empieza por «Error:» y se enlaza con aria-describedby. Repite el mismo texto en el resumen de errores.' },
      { type: 'example', id: 'text-input-ex-error', html: exError('es') },
      { type: 'list', items: [
        'Di qué ha pasado y cómo arreglarlo: «Introduce un número de teléfono de 9 cifras».',
        'Si está vacío: «Introduce tu número de teléfono».',
        'Si es demasiado largo: «El número de teléfono debe tener 9 cifras como máximo».',
        'Conserva lo que la persona escribió, aunque sea incorrecto.',
      ] },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'La etiqueta usa for con el id del campo, así al pulsarla se activa el campo y los lectores de pantalla la leen.',
        'El foco es un anillo oscuro de 3 px alrededor del borde. No lo quites.',
        'El error no depende solo del color: hay una barra lateral, el prefijo «Error:» y el texto del mensaje.',
      ] },
    ],
    en: [
      { type: 'example', id: 'text-input-ex-default', html: exDefault('en') },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'When the answer fits on one line: a name, an ID number, a phone number, an email address.' },
        dont: { title: 'When not to use this component', text: 'If the answer may take several sentences, use a textarea. If there are only a few possible answers, use radios or checkboxes.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'Always put a visible label above the field. Do not use placeholder text as the label: it disappears when people type.',
        'Only add hint text if it helps people answer. Link it to the field with aria-describedby.',
        'Match the width to the expected answer. A short field tells people a short answer is expected.',
        'Use the right type and autocomplete (type="tel", type="email", autocomplete="postal-code"…). Phones then show the right keyboard and browsers can fill in the data.',
        'Do not block copy and paste, or limit what people can type. Accept spaces and hyphens and remove them when you validate.',
      ] },
      { type: 'h3', text: 'Field width' },
      { type: 'p', text: 'By default it fills the available width. For answers of a known length, use es-input--width-20, es-input--width-10 or es-input--width-5 (roughly in characters).' },
      { type: 'example', id: 'text-input-ex-width', html: exWidth('en') },
      { type: 'h2', text: 'Error messages' },
      { type: 'p', text: 'If the answer is not valid, mark the group with es-form-group--error, put the message between the hint and the field, and add es-input--error to the field. The message starts with "Error:" and is linked with aria-describedby. Repeat the same text in the error summary.' },
      { type: 'example', id: 'text-input-ex-error', html: exError('en') },
      { type: 'list', items: [
        'Say what went wrong and how to fix it: "Enter a phone number with 9 digits".',
        'If it is empty: "Enter your phone number".',
        'If it is too long: "Phone number must be 9 digits or fewer".',
        'Keep what the person typed, even if it is wrong.',
      ] },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'The label uses for with the field id, so clicking it focuses the field and screen readers announce it.',
        'Focus is a 3px dark ring around the border. Do not remove it.',
        'The error does not rely on colour alone: there is a side bar, the "Error:" prefix and the message text.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'text-input-ex-default', html: exDefault('ca') },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: 'Quan la resposta cap en una línia: un nom, un DNI, un número de telèfon, una adreça electrònica.' },
        dont: { title: 'Quan no fer-lo servir', text: "Si la resposta pot ocupar diverses frases, fes servir una àrea de text. Si hi ha poques respostes possibles, fes servir botons d'opció o caselles." } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        "Posa sempre una etiqueta visible a sobre del camp. No facis servir el text d'exemple (placeholder) com a etiqueta: desapareix quan s'escriu.",
        'Afegeix una pista només si ajuda a respondre. Enllaça-la al camp amb aria-describedby.',
        "Ajusta l'amplada a la resposta esperada. Un camp curt indica que s'espera una resposta curta.",
        "Fes servir el tipus i l'emplenament automàtic adequats (type=\"tel\", type=\"email\", autocomplete=\"postal-code\"…). Així el mòbil mostra el teclat correcte i el navegador pot omplir les dades.",
        'No bloquegis copiar i enganxar, ni limitis el que es pot escriure. Accepta espais i guions i treu-los quan validis.',
      ] },
      { type: 'h3', text: 'Amplada del camp' },
      { type: 'p', text: "Per defecte ocupa tota l'amplada disponible. Per a respostes de longitud coneguda fes servir es-input--width-20, es-input--width-10 o es-input--width-5 (caràcters aproximats)." },
      { type: 'example', id: 'text-input-ex-width', html: exWidth('ca') },
      { type: 'h2', text: "Missatges d'error" },
      { type: 'p', text: "Si la resposta no és vàlida, marca el grup amb es-form-group--error, posa el missatge entre la pista i el camp i afegeix es-input--error al camp. El missatge comença amb «Error:» i s'enllaça amb aria-describedby. Repeteix el mateix text al resum d'errors." },
      { type: 'example', id: 'text-input-ex-error', html: exError('ca') },
      { type: 'list', items: [
        "Digues què ha passat i com arreglar-ho: «Introdueix un número de telèfon de 9 xifres».",
        'Si és buit: «Introdueix el teu número de telèfon».',
        'Si és massa llarg: «El número de telèfon ha de tenir 9 xifres com a màxim».',
        'Conserva el que la persona ha escrit, encara que sigui incorrecte.',
      ] },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        "L'etiqueta fa servir for amb l'id del camp; així, en prémer-la s'activa el camp i els lectors de pantalla la llegeixen.",
        "El focus és un anell fosc de 3 px al voltant de la vora. No el treguis.",
        "L'error no depèn només del color: hi ha una barra lateral, el prefix «Error:» i el text del missatge.",
      ] },
    ],
  },
};
