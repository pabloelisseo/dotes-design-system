import type { ComponentDoc } from '../../lib/components';

const table = (caption: string, head: string[], rows: string[][], numeric: number[] = []) => {
  const h = (i: number) => (numeric.includes(i) ? 'es-table__header es-table__header--numeric' : 'es-table__header');
  const c = (i: number) => (numeric.includes(i) ? 'es-table__cell es-table__cell--numeric' : 'es-table__cell');
  return `<table class="es-table">
  <caption class="es-table__caption">${caption}</caption>
  <thead class="es-table__head">
    <tr class="es-table__row">
${head.map((t, i) => `      <th scope="col" class="${h(i)}">${t}</th>`).join('\n')}
    </tr>
  </thead>
  <tbody class="es-table__body">
${rows.map((r) => `    <tr class="es-table__row">
${r.map((t, i) => `      <td class="${c(i)}">${t}</td>`).join('\n')}
    </tr>`).join('\n')}
  </tbody>
</table>`;
};

export const component: ComponentDoc = {
  id: 'table',
  version: '0.1.0',
  penpot: ['Table'],
  slugs: { es: 'tabla', en: 'table', ca: 'taula' },
  name: { es: 'Tabla', en: 'Table', ca: 'Taula' },
  description: {
    es: 'Usa una tabla para que la gente compare datos ordenados en filas y columnas.',
    en: 'Use a table to help people compare data arranged in rows and columns.',
    ca: 'Fes servir una taula perquè la gent compari dades ordenades en files i columnes.',
  },
  tokens: [
    'color.text.primary', 'color.border.subtle', 'color.border.input', 'border.width.thin', 'border.width.default',
    'font.family.base', 'font.size.md', 'font.size.lg', 'font.weight.bold', 'spacing.3', 'spacing.4', 'spacing.5', 'spacing.6',
  ],
  body: {
    es: [
      { type: 'example', id: 'table-default', html: table('Tus trámites', ['Trámite', 'Plazo', 'Estado'], [
        ['Renovación del DNI', '15 días', 'En trámite'],
        ['Certificado de empadronamiento', '3 días', 'Completado'],
        ['Solicitud de beca', '2 meses', 'Borrador'],
      ]) },
      { type: 'example', id: 'table-numeric', label: 'Con números', html: table('Tasas de expedición', ['Documento', 'Tasa'], [
        ['DNI', '12,00 €'],
        ['Pasaporte', '30,00 €'],
        ['Duplicado del permiso de conducir', '20,81 €'],
      ], [1]) },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Para datos que la persona necesita comparar, como plazos, estados o importes de varios trámites.' },
        dont: { title: 'Cuándo no usarlo', text: 'No uses tablas para colocar elementos en la página. Para pares de clave y valor, usa la lista de resumen.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Pon siempre un título en el elemento caption. Di qué contiene la tabla.',
        'La fila de encabezados va en negrita, con una línea oscura debajo. Cada fila de datos lleva una línea gris.',
        'Evita tablas muy anchas. En móvil, piensa si una lista de resumen funciona mejor.',
      ] },
      { type: 'html', html: 'Alinea a la derecha las columnas de números con <code>es-table__cell--numeric</code> y su encabezado con <code>es-table__header--numeric</code>. Las cifras usan dígitos del mismo ancho, así se comparan mejor.' },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'html', html: 'Usa <code>th</code> con <code>scope="col"</code> en los encabezados de columna. Si la primera columna identifica cada fila, usa <code>th</code> con <code>scope="row"</code> en ella.' },
      { type: 'list', items: [
        'El caption da nombre a la tabla: los lectores de pantalla lo anuncian al entrar.',
        'No combines celdas salvo que sea imprescindible. Las tablas simples se entienden mejor con lector de pantalla.',
      ] },
    ],
    en: [
      { type: 'example', id: 'table-default', html: table('Your applications', ['Application', 'Time to process', 'Status'], [
        ['ID card renewal', '15 days', 'In progress'],
        ['Proof of address', '3 days', 'Completed'],
        ['Grant application', '2 months', 'Draft'],
      ]) },
      { type: 'example', id: 'table-numeric', label: 'With numbers', html: table('Issuing fees', ['Document', 'Fee'], [
        ['ID card', '€12.00'],
        ['Passport', '€30.00'],
        ['Replacement driving licence', '€20.81'],
      ], [1]) },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'For data that people need to compare, such as the time, status or cost of several applications.' },
        dont: { title: 'When not to use this component', text: 'Do not use tables to lay out a page. For key and value pairs, use a summary list.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'Always give the table a title in the caption element. Say what the table contains.',
        'The header row is bold, with a dark line below it. Each data row has a grey line.',
        'Avoid very wide tables. On mobile, think about whether a summary list works better.',
      ] },
      { type: 'html', html: 'Right-align number columns with <code>es-table__cell--numeric</code> and their header with <code>es-table__header--numeric</code>. Figures use digits of equal width, so they are easier to compare.' },
      { type: 'h2', text: 'Accessibility' },
      { type: 'html', html: 'Use <code>th</code> with <code>scope="col"</code> for column headers. If the first column identifies each row, use <code>th</code> with <code>scope="row"</code> there.' },
      { type: 'list', items: [
        'The caption names the table: screen readers announce it when people reach it.',
        'Do not merge cells unless you have to. Simple tables are easier to follow with a screen reader.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'table-default', html: table('Els teus tràmits', ['Tràmit', 'Termini', 'Estat'], [
        ['Renovació del DNI', '15 dies', 'En tràmit'],
        ["Certificat d'empadronament", '3 dies', 'Completat'],
        ['Sol·licitud de beca', '2 mesos', 'Esborrany'],
      ]) },
      { type: 'example', id: 'table-numeric', label: 'Amb números', html: table("Taxes d'expedició", ['Document', 'Taxa'], [
        ['DNI', '12,00 €'],
        ['Passaport', '30,00 €'],
        ['Duplicat del permís de conduir', '20,81 €'],
      ], [1]) },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: "Per a dades que la persona ha de comparar, com terminis, estats o imports de diversos tràmits." },
        dont: { title: 'Quan no fer-lo servir', text: "No facis servir taules per col·locar elements a la pàgina. Per a parells de clau i valor, fes servir la llista de resum." } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        "Posa sempre un títol a l'element caption. Digues què conté la taula.",
        "La fila d'encapçalaments va en negreta, amb una línia fosca a sota. Cada fila de dades porta una línia grisa.",
        "Evita les taules molt amples. Al mòbil, pensa si una llista de resum funciona millor.",
      ] },
      { type: 'html', html: "Alinea a la dreta les columnes de números amb <code>es-table__cell--numeric</code> i el seu encapçalament amb <code>es-table__header--numeric</code>. Les xifres fan servir dígits de la mateixa amplada, així es comparen millor." },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'html', html: "Fes servir <code>th</code> amb <code>scope=\"col\"</code> als encapçalaments de columna. Si la primera columna identifica cada fila, fes-hi servir <code>th</code> amb <code>scope=\"row\"</code>." },
      { type: 'list', items: [
        "El caption dona nom a la taula: els lectors de pantalla l'anuncien quan s'hi arriba.",
        "No combinis cel·les si no és imprescindible. Les taules simples s'entenen millor amb un lector de pantalla.",
      ] },
    ],
  },
};
