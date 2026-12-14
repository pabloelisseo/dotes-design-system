import type { ComponentDoc } from '../../lib/components';

const t = {
  es: { label: 'Provincia', choose: 'Selecciona una provincia', error: 'Error: Selecciona una provincia' },
  en: { label: 'Province', choose: 'Select a province', error: 'Error: Select a province' },
  ca: { label: 'Província', choose: 'Selecciona una província', error: 'Error: Selecciona una província' },
};
type L = keyof typeof t;

const options = (l: L) => `    <option value="">${t[l].choose}</option>
    <option value="03">Alicante/Alacant</option>
    <option value="08">Barcelona</option>
    <option value="28">Madrid</option>
    <option value="41">Sevilla</option>
    <option value="46">Valencia/València</option>`;

const exDefault = (l: L) => `<div class="es-form-group">
  <label class="es-label" for="select-province">${t[l].label}</label>
  <select class="es-select" id="select-province" name="provincia">
${options(l)}
  </select>
</div>`;

const exError = (l: L) => `<div class="es-form-group es-form-group--error">
  <label class="es-label" for="select-province-err">${t[l].label}</label>
  <p class="es-error-message" id="select-province-err-error">${t[l].error}</p>
  <select class="es-select es-select--error" id="select-province-err" name="provincia"
    aria-describedby="select-province-err-error">
${options(l)}
  </select>
</div>`;

export const component: ComponentDoc = {
  id: 'select',
  version: '0.1.0',
  penpot: ['Select'],
  slugs: { es: 'lista-desplegable', en: 'select', ca: 'llista-desplegable' },
  name: { es: 'Lista desplegable', en: 'Select', ca: 'Llista desplegable' },
  description: {
    es: 'Usa la lista desplegable para elegir una opción de una lista larga que la persona ya conoce, como su provincia.',
    en: 'Use a select to choose one option from a long list that people already know, such as their province.',
    ca: 'Fes servir la llista desplegable per triar una opció d’una llista llarga que la persona ja coneix, com la seva província.',
  },
  tokens: [
    'input.border-width', 'color.border.input', 'color.surface.default', 'color.text.primary', 'color.feedback.error',
    'color.focus.ring', 'focus.ring-width', 'radius.none', 'spacing.3',
    'font.family.base', 'font.size.md', 'font.weight.regular',
  ],
  body: {
    es: [
      { type: 'example', id: 'select-ex-default', html: exDefault('es') },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Para listas largas y conocidas, en las que la persona sabe qué buscar: provincias, países, años.' },
        dont: { title: 'Cuándo no usarlo', text: 'Si hay pocas opciones (menos de 8, más o menos), usa botones de opción: se ven todas sin abrir nada. Muchas personas tienen dificultades con los desplegables.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Es el select nativo del navegador, con el estilo de .ES. Funciona con teclado, con lector de pantalla y en el móvil sin JavaScript.',
        'Empieza con una opción vacía que diga qué hacer, como «Selecciona una provincia». No preselecciones una respuesta.',
        'Ordena las opciones de forma predecible, normalmente por orden alfabético.',
        'Mide al menos 280 px de ancho y crece con la opción más larga.',
      ] },
      { type: 'h2', text: 'Mensajes de error' },
      { type: 'p', text: 'Marca el grupo con es-form-group--error, pon el mensaje con «Error:» encima del desplegable y añade es-select--error.' },
      { type: 'example', id: 'select-ex-error', html: exError('es') },
      { type: 'list', items: [
        'Si no ha elegido nada: «Selecciona una provincia».',
      ] },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'La flecha se dibuja con el color del texto. En modo de alto contraste de Windows se muestra la flecha nativa.',
        'El foco es un anillo oscuro de 3 px alrededor del borde.',
        'Con el desplegable cerrado, las flechas del teclado pueden cambiar la opción en algunos navegadores. No envíes el formulario al cambiar de opción.',
      ] },
    ],
    en: [
      { type: 'example', id: 'select-ex-default', html: exDefault('en') },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'For long, familiar lists where people know what to look for: provinces, countries, years.' },
        dont: { title: 'When not to use this component', text: 'If there are only a few options (fewer than about 8), use radios: people can see them all without opening anything. Many people find selects hard to use.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'It is the browser’s native select with the .ES style. It works with a keyboard, a screen reader and on phones without JavaScript.',
        'Start with an empty option that says what to do, such as "Select a province". Do not preselect an answer.',
        'Order the options in a predictable way, usually alphabetically.',
        'It is at least 280px wide and grows with the longest option.',
      ] },
      { type: 'h2', text: 'Error messages' },
      { type: 'p', text: 'Mark the group with es-form-group--error, put the message starting with "Error:" above the select, and add es-select--error.' },
      { type: 'example', id: 'select-ex-error', html: exError('en') },
      { type: 'list', items: [
        'If nothing was chosen: "Select a province".',
      ] },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'The arrow is drawn in the text colour. In Windows high contrast mode the native arrow is shown.',
        'Focus is a 3px dark ring around the border.',
        'With the select closed, arrow keys can change the option in some browsers. Do not submit the form when the option changes.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'select-ex-default', html: exDefault('ca') },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: 'Per a llistes llargues i conegudes, en què la persona sap què ha de buscar: províncies, països, anys.' },
        dont: { title: 'Quan no fer-lo servir', text: "Si hi ha poques opcions (menys de 8, aproximadament), fes servir botons d'opció: es veuen totes sense obrir res. Molta gent té dificultats amb els desplegables." } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        "És el select natiu del navegador, amb l'estil de .ES. Funciona amb teclat, amb lector de pantalla i al mòbil sense JavaScript.",
        'Comença amb una opció buida que digui què cal fer, com «Selecciona una província». No preseleccionis cap resposta.',
        "Ordena les opcions d'una manera previsible, normalment per ordre alfabètic.",
        "Fa com a mínim 280 px d'amplada i creix amb l'opció més llarga.",
      ] },
      { type: 'h2', text: "Missatges d'error" },
      { type: 'p', text: 'Marca el grup amb es-form-group--error, posa el missatge amb «Error:» a sobre del desplegable i afegeix es-select--error.' },
      { type: 'example', id: 'select-ex-error', html: exError('ca') },
      { type: 'list', items: [
        'Si no ha triat res: «Selecciona una província».',
      ] },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        "La fletxa es dibuixa amb el color del text. En el mode d'alt contrast de Windows es mostra la fletxa nativa.",
        'El focus és un anell fosc de 3 px al voltant de la vora.',
        "Amb el desplegable tancat, les fletxes del teclat poden canviar l'opció en alguns navegadors. No enviïs el formulari quan canviï l'opció.",
      ] },
    ],
  },
};
