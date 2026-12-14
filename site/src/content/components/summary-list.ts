import type { ComponentDoc } from '../../lib/components';

type Row = [key: string, value: string, hidden?: string];
const list = (rows: Row[], action?: string) => `<dl class="es-summary-list">
${rows.map(([k, v, h]) => `  <div class="es-summary-list__row">
    <dt class="es-summary-list__key">${k}</dt>
    <dd class="es-summary-list__value">${v}</dd>${action && h ? `
    <dd class="es-summary-list__actions">
      <a class="es-link" href="#">${action}<span class="es-visually-hidden"> ${h}</span></a>
    </dd>` : ''}
  </div>`).join('\n')}
</dl>`;

export const component: ComponentDoc = {
  id: 'summary-list',
  version: '0.1.0',
  penpot: ['Summary list'],
  slugs: { es: 'lista-de-resumen', en: 'summary-list', ca: 'llista-de-resum' },
  name: { es: 'Lista de resumen', en: 'Summary list', ca: 'Llista de resum' },
  description: {
    es: 'Usa la lista de resumen para mostrar datos en pares de clave y valor, por ejemplo para que la persona revise sus respuestas antes de enviarlas.',
    en: 'Use a summary list to show information as key and value pairs, for example so people can check their answers before they send them.',
    ca: 'Fes servir la llista de resum per mostrar dades en parells de clau i valor, per exemple perquè la persona revisi les respostes abans d’enviar-les.',
  },
  tokens: [
    'color.text.primary', 'color.border.subtle', 'border.width.thin', 'font.family.base', 'font.size.md', 'font.weight.bold',
    'spacing.1', 'spacing.2', 'spacing.3', 'spacing.5', 'spacing.6',
  ],
  body: {
    es: [
      { type: 'example', id: 'summary-list-default', html: list([
        ['Nombre', 'María García López', 'nombre'],
        ['DNI', '12345678Z', 'DNI'],
        ['Oficina', 'Madrid – Calle de Alcalá, 34', 'oficina'],
        ['Fecha', 'Martes 14 de enero, 10:30', 'fecha'],
      ], 'Cambiar') },
      { type: 'example', id: 'summary-list-no-actions', label: 'Sin acciones', html: list([
        ['Número de expediente', 'EXP-2026-004512'],
        ['Fecha de presentación', '3 de diciembre de 2026'],
      ]) },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Para revisar las respuestas al final de un formulario o para mostrar los datos de un expediente.' },
        dont: { title: 'Cuándo no usarlo', text: 'No la uses para datos de varias columnas que hay que comparar entre sí: usa una tabla.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Cada fila tiene una clave, un valor y, si hace falta, una acción.',
        'La acción «Cambiar» lleva a la pregunta correspondiente. Cuando la persona guarda el cambio, devuélvela a la lista.',
        'Si una fila no tiene acción, su valor ocupa el espacio libre.',
        'En pantallas estrechas, la clave, el valor y la acción se ponen uno debajo de otro.',
      ] },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'html', html: 'Es una lista de descripción (<code>dl</code>): los lectores de pantalla leen cada clave con su valor.' },
      { type: 'html', html: 'Cada enlace «Cambiar» lleva texto oculto con la clave: <code>Cambiar&lt;span class="es-visually-hidden"&gt; nombre&lt;/span&gt;</code>. Así, en la lista de enlaces de un lector de pantalla, cada uno se distingue de los demás.' },
    ],
    en: [
      { type: 'example', id: 'summary-list-default', html: list([
        ['Name', 'María García López', 'name'],
        ['ID number', '12345678Z', 'ID number'],
        ['Office', 'Madrid – Calle de Alcalá, 34', 'office'],
        ['Date', 'Tuesday 14 January, 10:30am', 'date'],
      ], 'Change') },
      { type: 'example', id: 'summary-list-no-actions', label: 'Without actions', html: list([
        ['Case number', 'EXP-2026-004512'],
        ['Date submitted', '3 December 2026'],
      ]) },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'To let people check their answers at the end of a form, or to show the details of a case.' },
        dont: { title: 'When not to use this component', text: 'Do not use it for data in several columns that people need to compare: use a table.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'Each row has a key, a value and, if needed, an action.',
        'The “Change” action goes to the matching question. When the person saves the change, take them back to the list.',
        'If a row has no action, its value takes the free space.',
        'On narrow screens, the key, value and action stack on top of each other.',
      ] },
      { type: 'h2', text: 'Accessibility' },
      { type: 'html', html: 'It is a description list (<code>dl</code>): screen readers read each key with its value.' },
      { type: 'html', html: 'Each “Change” link has hidden text with the key: <code>Change&lt;span class="es-visually-hidden"&gt; name&lt;/span&gt;</code>. This way each link stands apart in a screen reader’s list of links.' },
    ],
    ca: [
      { type: 'example', id: 'summary-list-default', html: list([
        ['Nom', 'María García López', 'nom'],
        ['DNI', '12345678Z', 'DNI'],
        ['Oficina', 'Madrid – Calle de Alcalá, 34', 'oficina'],
        ['Data', 'Dimarts 14 de gener, 10.30 h', 'data'],
      ], 'Canviar') },
      { type: 'example', id: 'summary-list-no-actions', label: 'Sense accions', html: list([
        ["Número d'expedient", 'EXP-2026-004512'],
        ['Data de presentació', '3 de desembre de 2026'],
      ]) },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: "Per revisar les respostes al final d'un formulari o per mostrar les dades d'un expedient." },
        dont: { title: 'Quan no fer-lo servir', text: "No la facis servir per a dades de diverses columnes que cal comparar entre si: fes servir una taula." } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        'Cada fila té una clau, un valor i, si cal, una acció.',
        "L'acció «Canviar» porta a la pregunta corresponent. Quan la persona desa el canvi, torna-la a la llista.",
        "Si una fila no té acció, el valor ocupa l'espai lliure.",
        "A les pantalles estretes, la clau, el valor i l'acció es posen l'un sota l'altre.",
      ] },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'html', html: 'És una llista de descripció (<code>dl</code>): els lectors de pantalla llegeixen cada clau amb el seu valor.' },
      { type: 'html', html: "Cada enllaç «Canviar» porta text amagat amb la clau: <code>Canviar&lt;span class=\"es-visually-hidden\"&gt; nom&lt;/span&gt;</code>. Així, a la llista d'enllaços d'un lector de pantalla, cadascun es distingeix dels altres." },
    ],
  },
};
