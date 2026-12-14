import type { ComponentDoc } from '../../lib/components';

const ex = {
  es: '<div class="es-inset-text">\n  Puede tardar hasta 10 días hábiles en recibir respuesta.\n</div>',
  en: '<div class="es-inset-text">\n  It can take up to 10 working days to get a reply.\n</div>',
  ca: '<div class="es-inset-text">\n  Pot trigar fins a 10 dies hàbils a rebre resposta.\n</div>',
};

export const component: ComponentDoc = {
  id: 'inset-text',
  version: '0.1.0',
  penpot: ['Inset text'],
  slugs: { es: 'texto-destacado', en: 'inset-text', ca: 'text-destacat' },
  name: { es: 'Texto destacado', en: 'Inset text', ca: 'Text destacat' },
  description: {
    es: 'Usa el texto destacado para separar del resto del contenido una cita, un ejemplo o información adicional.',
    en: 'Use inset text to set apart a quote, an example or additional information from the rest of the content.',
    ca: 'Fes servir el text destacat per separar de la resta del contingut una cita, un exemple o informació addicional.',
  },
  tokens: ['accent.border-width', 'color.border.subtle', 'color.text.primary', 'spacing.2', 'spacing.4', 'font.family.base', 'font.size.md'],
  body: {
    es: [
      { type: 'example', id: 'inset-default', html: ex.es },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Para información que la persona debe tener en cuenta, como un plazo o una condición.' },
        dont: { title: 'Cuándo no usarlo', text: 'No lo uses para avisos importantes o consecuencias legales. Usa el texto de advertencia.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Úsalo con moderación. Si hay demasiado, deja de destacar.',
        'Puede contener varios párrafos o una lista.',
        'La barra gris es decorativa: no transmite información por sí sola.',
      ] },
    ],
    en: [
      { type: 'example', id: 'inset-default', html: ex.en },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'For information people need to keep in mind, such as a deadline or a condition.' },
        dont: { title: 'When not to use this component', text: 'Do not use it for important warnings or legal consequences. Use warning text.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'Use it sparingly. If there is too much, it stops standing out.',
        'It can hold several paragraphs or a list.',
        'The grey bar is decorative: it carries no information on its own.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'inset-default', html: ex.ca },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: 'Per a informació que la persona ha de tenir en compte, com un termini o una condició.' },
        dont: { title: 'Quan no fer-lo servir', text: "No el facis servir per a avisos importants o conseqüències legals. Fes servir el text d'advertència." } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        "Fes-lo servir amb moderació. Si n'hi ha massa, deixa de destacar.",
        'Pot contenir diversos paràgrafs o una llista.',
        'La barra grisa és decorativa: no transmet informació per si sola.',
      ] },
    ],
  },
};
