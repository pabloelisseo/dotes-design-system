import type { ComponentDoc } from '../../lib/components';

const types = (t: [string, string, string, string]) =>
  `<strong class="es-tag">${t[0]}</strong>\n<strong class="es-tag es-tag--success">${t[1]}</strong>\n<strong class="es-tag es-tag--error">${t[2]}</strong>\n<strong class="es-tag es-tag--neutral">${t[3]}</strong>`;

export const component: ComponentDoc = {
  id: 'tag',
  version: '0.1.0',
  penpot: ['Tag'],
  slugs: { es: 'etiqueta', en: 'tag', ca: 'etiqueta' },
  name: { es: 'Etiqueta', en: 'Tag', ca: 'Etiqueta' },
  description: {
    es: 'Usa etiquetas para mostrar el estado de algo, como una solicitud o un trámite.',
    en: 'Use tags to show the status of something, such as an application or a transaction.',
    ca: "Fes servir etiquetes per mostrar l'estat d'alguna cosa, com una sol·licitud o un tràmit.",
  },
  tokens: [
    'color.feedback.info-bg', 'color.action.primary.bg', 'color.feedback.success-bg', 'color.feedback.success',
    'color.feedback.error-bg', 'color.feedback.error', 'color.surface.subtle', 'color.text.primary',
    'spacing.1', 'spacing.2', 'border.width.thin', 'font.family.base', 'font.size.md', 'font.weight.bold',
  ],
  body: {
    es: [
      { type: 'example', id: 'tag-default', html: '<strong class="es-tag">En trámite</strong>' },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Para indicar un estado que cambia, por ejemplo en una lista de solicitudes, o la fase de un servicio.' },
        dont: { title: 'Cuándo no usarlo', text: 'No lo uses como enlace o botón, ni para destacar texto que no es un estado.' } },
      { type: 'h2', text: 'Tipos' },
      { type: 'p', text: 'Hay cuatro tipos. Elige el que encaje con el significado del estado.' },
      { type: 'example', id: 'tag-types', html: types(['En trámite', 'Completado', 'Rechazado', 'Borrador']) },
      { type: 'list', items: [
        'Por defecto (azul): en curso o informativo.',
        'Éxito (es-tag--success, verde): terminado o aprobado.',
        'Error (es-tag--error, rojo): rechazado o que necesita una acción.',
        'Neutro (es-tag--neutral, gris): sin empezar o en borrador.',
      ] },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Usa textos cortos, de una o dos palabras, en minúscula salvo la inicial.',
        'Usa los mismos textos para los mismos estados en todo el servicio.',
        'Si solo hay un estado posible, no hace falta etiqueta.',
      ] },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'El color no basta para entender el estado: el texto siempre debe decirlo.',
        'Usa <strong> para que el estado tenga peso en el texto. Si no lo necesitas, también vale <span>.',
        'En modo de alto contraste la etiqueta se dibuja con un borde.',
      ] },
    ],
    en: [
      { type: 'example', id: 'tag-default', html: '<strong class="es-tag">In progress</strong>' },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'To show a status that changes, for example in a list of applications, or the phase of a service.' },
        dont: { title: 'When not to use this component', text: 'Do not use it as a link or a button, or to highlight text that is not a status.' } },
      { type: 'h2', text: 'Types' },
      { type: 'p', text: 'There are four types. Choose the one that matches what the status means.' },
      { type: 'example', id: 'tag-types', html: types(['In progress', 'Completed', 'Rejected', 'Draft']) },
      { type: 'list', items: [
        'Default (blue): in progress or for information.',
        'Success (es-tag--success, green): finished or approved.',
        'Error (es-tag--error, red): rejected or needs an action.',
        'Neutral (es-tag--neutral, grey): not started or draft.',
      ] },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'Keep the text short, one or two words, in sentence case.',
        'Use the same text for the same status across the whole service.',
        'If there is only one possible status, you do not need a tag.',
      ] },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'Colour alone is not enough to understand the status: the text must always say it.',
        'Use <strong> so the status carries weight in the text. If you do not need that, <span> also works.',
        'In high contrast mode the tag is drawn with a border.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'tag-default', html: '<strong class="es-tag">En tràmit</strong>' },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: "Per indicar un estat que canvia, per exemple en una llista de sol·licituds, o la fase d'un servei." },
        dont: { title: 'Quan no fer-lo servir', text: 'No el facis servir com a enllaç o botó, ni per destacar text que no és un estat.' } },
      { type: 'h2', text: 'Tipus' },
      { type: 'p', text: "Hi ha quatre tipus. Tria el que encaixi amb el significat de l'estat." },
      { type: 'example', id: 'tag-types', html: types(['En tràmit', 'Completat', 'Rebutjat', 'Esborrany']) },
      { type: 'list', items: [
        'Per defecte (blau): en curs o informatiu.',
        'Èxit (es-tag--success, verd): acabat o aprovat.',
        'Error (es-tag--error, vermell): rebutjat o que necessita una acció.',
        'Neutre (es-tag--neutral, gris): sense començar o en esborrany.',
      ] },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        'Fes servir textos curts, d’una o dues paraules, en minúscula excepte la inicial.',
        'Fes servir els mateixos textos per als mateixos estats a tot el servei.',
        'Si només hi ha un estat possible, no cal etiqueta.',
      ] },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        "El color no n'hi ha prou per entendre l'estat: el text sempre l'ha de dir.",
        'Fes servir <strong> perquè l’estat tingui pes en el text. Si no ho necessites, també serveix <span>.',
        "En mode d'alt contrast l'etiqueta es dibuixa amb una vora.",
      ] },
    ],
  },
};
