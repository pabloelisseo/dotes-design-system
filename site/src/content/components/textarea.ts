import type { ComponentDoc } from '../../lib/components';

const t = {
  es: {
    label: 'Motivo de la cita',
    hint: 'No incluyas datos personales sensibles.',
    error: 'Error: Describe el motivo de la cita',
  },
  en: {
    label: 'Reason for the appointment',
    hint: 'Do not include sensitive personal information.',
    error: 'Error: Describe the reason for the appointment',
  },
  ca: {
    label: 'Motiu de la cita',
    hint: 'No incloguis dades personals sensibles.',
    error: 'Error: Descriu el motiu de la cita',
  },
};
type L = keyof typeof t;

const exDefault = (l: L) => `<div class="es-form-group">
  <label class="es-label" for="textarea-reason">${t[l].label}</label>
  <div class="es-hint" id="textarea-reason-hint">${t[l].hint}</div>
  <textarea class="es-textarea" id="textarea-reason" name="motivo" rows="5"
    aria-describedby="textarea-reason-hint"></textarea>
</div>`;

const exError = (l: L) => `<div class="es-form-group es-form-group--error">
  <label class="es-label" for="textarea-reason-err">${t[l].label}</label>
  <div class="es-hint" id="textarea-reason-err-hint">${t[l].hint}</div>
  <p class="es-error-message" id="textarea-reason-err-error">${t[l].error}</p>
  <textarea class="es-textarea es-textarea--error" id="textarea-reason-err" name="motivo" rows="5"
    aria-describedby="textarea-reason-err-hint textarea-reason-err-error"></textarea>
</div>`;

export const component: ComponentDoc = {
  id: 'textarea',
  version: '0.1.0',
  penpot: ['Textarea'],
  slugs: { es: 'area-de-texto', en: 'textarea', ca: 'area-de-text' },
  name: { es: 'Área de texto', en: 'Textarea', ca: 'Àrea de text' },
  description: {
    es: 'Usa el área de texto para pedir una respuesta larga, de varias líneas, escrita con tus propias palabras.',
    en: 'Use a textarea to ask for a long answer, over several lines, in the person’s own words.',
    ca: "Fes servir l'àrea de text per demanar una resposta llarga, de diverses línies, amb paraules pròpies.",
  },
  tokens: [
    'input.border-width', 'color.border.input', 'color.surface.default', 'color.text.primary', 'color.feedback.error',
    'color.focus.ring', 'focus.ring-width', 'radius.none', 'spacing.3', 'spacing.7',
    'font.family.base', 'font.size.md', 'font.weight.regular',
  ],
  body: {
    es: [
      { type: 'example', id: 'textarea-ex-default', html: exDefault('es') },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Cuando necesitas una explicación que no cabe en una línea, como el motivo de una solicitud.' },
        dont: { title: 'Cuándo no usarlo', text: 'Para respuestas cortas usa un campo de texto. Antes de pedir texto libre, piensa si puedes ofrecer opciones.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Pon una etiqueta visible encima. Si ayuda, añade una pista y enlázala con aria-describedby.',
        'Ajusta la altura con el atributo rows a la longitud que esperas. Por defecto usa 5 filas.',
        'La persona puede hacerla más alta arrastrando la esquina. No lo impidas.',
        'Si hay un límite de caracteres, dilo en la pista y explica el motivo.',
      ] },
      { type: 'h2', text: 'Mensajes de error' },
      { type: 'p', text: 'Igual que en el campo de texto: es-form-group--error en el grupo, el mensaje con «Error:» entre la pista y el campo, y es-textarea--error en el área de texto.' },
      { type: 'example', id: 'textarea-ex-error', html: exError('es') },
      { type: 'list', items: [
        'Si está vacía: «Describe el motivo de la cita».',
        'Si es demasiado larga: «El motivo debe tener 500 caracteres como máximo».',
        'Conserva el texto escrito para que la persona no tenga que repetirlo.',
      ] },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'Usa una etiqueta con for, no solo un texto de ejemplo.',
        'El foco es un anillo oscuro de 3 px alrededor del borde.',
        'El error se indica con una barra lateral, el prefijo «Error:» y el texto, no solo con el color.',
      ] },
    ],
    en: [
      { type: 'example', id: 'textarea-ex-default', html: exDefault('en') },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'When you need an explanation that does not fit on one line, such as the reason for a request.' },
        dont: { title: 'When not to use this component', text: 'For short answers, use a text input. Before asking for free text, think about whether you can offer options.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'Put a visible label above it. If it helps, add hint text and link it with aria-describedby.',
        'Set the height with the rows attribute to match the length you expect. The default is 5 rows.',
        'People can make it taller by dragging the corner. Do not prevent this.',
        'If there is a character limit, say so in the hint and explain why.',
      ] },
      { type: 'h2', text: 'Error messages' },
      { type: 'p', text: 'The same as for the text input: es-form-group--error on the group, the message starting with "Error:" between the hint and the field, and es-textarea--error on the textarea.' },
      { type: 'example', id: 'textarea-ex-error', html: exError('en') },
      { type: 'list', items: [
        'If it is empty: "Describe the reason for the appointment".',
        'If it is too long: "Reason must be 500 characters or fewer".',
        'Keep the text people wrote so they do not have to type it again.',
      ] },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'Use a label with for, not just placeholder text.',
        'Focus is a 3px dark ring around the border.',
        'The error is shown with a side bar, the "Error:" prefix and the text, not with colour alone.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'textarea-ex-default', html: exDefault('ca') },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: "Quan necessites una explicació que no cap en una línia, com el motiu d'una sol·licitud." },
        dont: { title: 'Quan no fer-lo servir', text: 'Per a respostes curtes fes servir un camp de text. Abans de demanar text lliure, pensa si pots oferir opcions.' } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        "Posa una etiqueta visible a sobre. Si ajuda, afegeix una pista i enllaça-la amb aria-describedby.",
        "Ajusta l'alçada amb l'atribut rows a la llargada que esperes. Per defecte fes servir 5 files.",
        'La persona la pot fer més alta arrossegant la cantonada. No ho impedeixis.',
        'Si hi ha un límit de caràcters, digues-ho a la pista i explica el motiu.',
      ] },
      { type: 'h2', text: "Missatges d'error" },
      { type: 'p', text: "Igual que al camp de text: es-form-group--error al grup, el missatge amb «Error:» entre la pista i el camp, i es-textarea--error a l'àrea de text." },
      { type: 'example', id: 'textarea-ex-error', html: exError('ca') },
      { type: 'list', items: [
        'Si és buida: «Descriu el motiu de la cita».',
        'Si és massa llarga: «El motiu ha de tenir 500 caràcters com a màxim».',
        "Conserva el text escrit perquè la persona no l'hagi de repetir.",
      ] },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        "Fes servir una etiqueta amb for, no només un text d'exemple.",
        'El focus és un anell fosc de 3 px al voltant de la vora.',
        "L'error s'indica amb una barra lateral, el prefix «Error:» i el text, no només amb el color.",
      ] },
    ],
  },
};
