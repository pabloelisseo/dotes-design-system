import type { ComponentDoc } from '../../lib/components';

const t = {
  es: {
    name: 'Nombre completo', nameHint: 'Tal como aparece en tu DNI o NIE.',
    title: 'Hay un problema',
    phone: 'Número de teléfono', phoneHint: 'Te llamaremos solo para confirmar la cita.',
    phoneError: 'Introduce un número de teléfono de 9 cifras',
    legend: '¿Cómo quieres que te atendamos?', options: ['Presencial', 'Por teléfono', 'Por videollamada'],
    province: 'Provincia', choose: 'Selecciona una provincia', provinceError: 'Selecciona una provincia',
  },
  en: {
    name: 'Full name', nameHint: 'As it appears on your ID card or foreigner ID.',
    title: 'There is a problem',
    phone: 'Phone number', phoneHint: 'We will only call you to confirm the appointment.',
    phoneError: 'Enter a phone number with 9 digits',
    legend: 'How would you like us to see you?', options: ['In person', 'By phone', 'By video call'],
    province: 'Province', choose: 'Select a province', provinceError: 'Select a province',
  },
  ca: {
    name: 'Nom complet', nameHint: 'Tal com apareix al teu DNI o NIE.',
    title: 'Hi ha un problema',
    phone: 'Número de telèfon', phoneHint: 'Només et trucarem per confirmar la cita.',
    phoneError: 'Introdueix un número de telèfon de 9 xifres',
    legend: 'Com vols que t’atenguem?', options: ['Presencial', 'Per telèfon', 'Per videotrucada'],
    province: 'Província', choose: 'Selecciona una província', provinceError: 'Selecciona una província',
  },
};
type L = keyof typeof t;

const exBasic = (l: L) => `<div class="es-form-group">
  <label class="es-label" for="form-group-name">${t[l].name}</label>
  <div class="es-hint" id="form-group-name-hint">${t[l].nameHint}</div>
  <input class="es-input" id="form-group-name" name="nombre" type="text"
    autocomplete="name" spellcheck="false" aria-describedby="form-group-name-hint">
</div>`;

const radio = (l: L, i: number) => {
  const id = i === 0 ? 'form-group-channel' : `form-group-channel-${i + 1}`;
  return `      <div class="es-radios__item">
        <input class="es-radios__input" id="${id}" name="atencion" type="radio" value="${i + 1}"${i === 0 ? ' checked' : ''}>
        <label class="es-radios__label" for="${id}">${t[l].options[i]}</label>
      </div>`;
};

const exForm = (l: L) => `<es-error-summary class="es-error-summary" tabindex="-1" data-autofocus="false">
  <div role="alert">
    <h2 class="es-error-summary__title">${t[l].title}</h2>
    <ul class="es-error-summary__list">
      <li><a href="#form-group-phone">${t[l].phoneError}</a></li>
      <li><a href="#form-group-province">${t[l].provinceError}</a></li>
    </ul>
  </div>
</es-error-summary>

<div class="es-form-group es-form-group--error">
  <label class="es-label" for="form-group-phone">${t[l].phone}</label>
  <div class="es-hint" id="form-group-phone-hint">${t[l].phoneHint}</div>
  <p class="es-error-message" id="form-group-phone-error">Error: ${t[l].phoneError}</p>
  <input class="es-input es-input--width-20 es-input--error" id="form-group-phone" name="telefono" type="tel"
    autocomplete="tel" value="1234567" aria-describedby="form-group-phone-hint form-group-phone-error">
</div>

<div class="es-form-group">
  <fieldset class="es-fieldset">
    <legend class="es-fieldset__legend">${t[l].legend}</legend>
    <div class="es-radios">
${[0, 1, 2].map((i) => radio(l, i)).join('\n')}
    </div>
  </fieldset>
</div>

<div class="es-form-group es-form-group--error">
  <label class="es-label" for="form-group-province">${t[l].province}</label>
  <p class="es-error-message" id="form-group-province-error">Error: ${t[l].provinceError}</p>
  <select class="es-select es-select--error" id="form-group-province" name="provincia"
    aria-describedby="form-group-province-error">
    <option value="">${t[l].choose}</option>
    <option value="08">Barcelona</option>
    <option value="28">Madrid</option>
    <option value="41">Sevilla</option>
  </select>
</div>`;

const anatomy = `<div class="es-form-group [es-form-group--error]">
  <label class="es-label" for="…">…</label>
  <div class="es-hint" id="…-hint">…</div>
  <p class="es-error-message" id="…-error">Error: …</p>
  <!-- es-input | es-textarea | es-select -->
</div>

<div class="es-form-group [es-form-group--error]">
  <fieldset class="es-fieldset" aria-describedby="…-hint …-error">
    <legend class="es-fieldset__legend">…</legend>
    <div class="es-hint" id="…-hint">…</div>
    <p class="es-error-message" id="…-error">Error: …</p>
    <!-- es-radios | es-checkboxes -->
  </fieldset>
</div>`;

export const component: ComponentDoc = {
  id: 'form-group',
  version: '0.1.0',
  penpot: ['Text input', 'Textarea', 'Select', 'Radios', 'Checkboxes'],
  slugs: { es: 'campos-de-formulario', en: 'form-fields', ca: 'camps-de-formulari' },
  name: { es: 'Campos de formulario', en: 'Form fields', ca: 'Camps de formulari' },
  description: {
    es: 'Cada pregunta de un formulario se monta igual: etiqueta, pista si hace falta, mensaje de error si lo hay y el campo.',
    en: 'Every question in a form is built the same way: label, hint if needed, error message if there is one, and the field.',
    ca: "Cada pregunta d'un formulari es munta igual: etiqueta, pista si cal, missatge d'error si n'hi ha i el camp.",
  },
  tokens: [
    'accent.border-width', 'color.feedback.error', 'color.text.primary', 'color.text.secondary',
    'spacing.2', 'spacing.3', 'spacing.4', 'spacing.6',
    'font.family.base', 'font.size.md', 'font.size.lg', 'font.weight.bold', 'font.weight.regular',
  ],
  body: {
    es: [
      { type: 'example', id: 'form-group-ex-basic', html: exBasic('es') },
      { type: 'h2', text: 'Partes' },
      { type: 'list', items: [
        'es-form-group: envuelve una pregunta. Separa cada pregunta 32 px de la siguiente.',
        'es-label: la pregunta, en negrita, siempre visible. Se enlaza al campo con for.',
        'es-hint: una pista opcional, en gris. Úsala solo si ayuda a responder.',
        'es-error-message: el error, en rojo y negrita, empezando por «Error:».',
        'es-fieldset y es-fieldset__legend: agrupan botones de opción y casillas. La pregunta va en el legend, a 20 px.',
      ] },
      { type: 'code', label: 'Estructura', code: anatomy },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'El orden es siempre el mismo: etiqueta, pista, error y campo. Hay 8 px entre ellos (12 px dentro de un fieldset).',
        'Una pregunta por grupo. No pongas dos campos bajo la misma etiqueta.',
        'Enlaza la pista y el error al campo (o al fieldset) con aria-describedby, en ese orden.',
        'Los id deben ser únicos en la página.',
      ] },
      { type: 'h2', text: 'Estado de error' },
      { type: 'p', text: 'Añade es-form-group--error al grupo. Aparece una barra roja de 4 px a la izquierda y el mensaje de error encima del campo. El campo también lleva su modificador de error (es-input--error, es-select--error…). Arriba de la página, el resumen de errores enlaza a cada campo.' },
      { type: 'example', id: 'form-group-ex-form', label: 'Datos de contacto', html: exForm('es') },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'El error no depende del color: la barra, el prefijo «Error:» y el texto lo indican.',
        'Los lectores de pantalla leen la etiqueta, después la pista y el error, gracias a aria-describedby.',
        'No desactives campos. Si una pregunta no aplica, no la muestres.',
      ] },
    ],
    en: [
      { type: 'example', id: 'form-group-ex-basic', html: exBasic('en') },
      { type: 'h2', text: 'Parts' },
      { type: 'list', items: [
        'es-form-group: wraps one question. It leaves 32px before the next question.',
        'es-label: the question, in bold, always visible. Linked to the field with for.',
        'es-hint: optional hint text, in grey. Only use it if it helps people answer.',
        'es-error-message: the error, in bold red, starting with "Error:".',
        'es-fieldset and es-fieldset__legend: group radios and checkboxes. The question goes in the legend, at 20px.',
      ] },
      { type: 'code', label: 'Structure', code: anatomy },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'The order is always the same: label, hint, error and field. They are 8px apart (12px inside a fieldset).',
        'One question per group. Do not put two fields under the same label.',
        'Link the hint and the error to the field (or the fieldset) with aria-describedby, in that order.',
        'Ids must be unique on the page.',
      ] },
      { type: 'h2', text: 'Error state' },
      { type: 'p', text: 'Add es-form-group--error to the group. A 4px red bar appears on the left and the error message above the field. The field also gets its error modifier (es-input--error, es-select--error…). At the top of the page, the error summary links to each field.' },
      { type: 'example', id: 'form-group-ex-form', label: 'Contact details', html: exForm('en') },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'The error does not rely on colour: the bar, the "Error:" prefix and the text all show it.',
        'Screen readers read the label, then the hint and the error, thanks to aria-describedby.',
        'Do not disable fields. If a question does not apply, do not show it.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'form-group-ex-basic', html: exBasic('ca') },
      { type: 'h2', text: 'Parts' },
      { type: 'list', items: [
        'es-form-group: embolcalla una pregunta. Deixa 32 px fins a la pregunta següent.',
        "es-label: la pregunta, en negreta, sempre visible. S'enllaça al camp amb for.",
        "es-hint: una pista opcional, en gris. Fes-la servir només si ajuda a respondre.",
        "es-error-message: l'error, en vermell i negreta, començant amb «Error:».",
        "es-fieldset i es-fieldset__legend: agrupen botons d'opció i caselles. La pregunta va al legend, a 20 px.",
      ] },
      { type: 'code', label: 'Estructura', code: anatomy },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        "L'ordre és sempre el mateix: etiqueta, pista, error i camp. Hi ha 8 px entre ells (12 px dins d'un fieldset).",
        'Una pregunta per grup. No posis dos camps sota la mateixa etiqueta.',
        "Enllaça la pista i l'error al camp (o al fieldset) amb aria-describedby, en aquest ordre.",
        'Els id han de ser únics a la pàgina.',
      ] },
      { type: 'h2', text: "Estat d'error" },
      { type: 'p', text: "Afegeix es-form-group--error al grup. Apareix una barra vermella de 4 px a l'esquerra i el missatge d'error a sobre del camp. El camp també porta el seu modificador d'error (es-input--error, es-select--error…). A dalt de la pàgina, el resum d'errors enllaça a cada camp." },
      { type: 'example', id: 'form-group-ex-form', label: 'Dades de contacte', html: exForm('ca') },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        "L'error no depèn del color: la barra, el prefix «Error:» i el text ho indiquen.",
        "Els lectors de pantalla llegeixen l'etiqueta i després la pista i l'error, gràcies a aria-describedby.",
        'No desactivis camps. Si una pregunta no és aplicable, no la mostris.',
      ] },
    ],
  },
};
