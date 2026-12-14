import type { Localised } from '../lib/i18n';

export const meta: Localised<{ title: string; description: string }> = {
  es: { title: 'Botón', description: 'Usa un botón para ayudar a los usuarios a hacer algo, como enviar un formulario o empezar un servicio.' },
  en: { title: 'Button', description: 'Use a button to help users do something, such as submit a form or start a service.' },
  ca: { title: 'Botó', description: 'Fes servir un botó per ajudar els usuaris a fer alguna cosa, com enviar un formulari o començar un servei.' },
};

const arrow = `<svg class="es-button__icon" aria-hidden="true" focusable="false" viewBox="0 0 20 20">
    <path d="M11.3 3.3 10 4.6l4.4 4.5H2v1.8h12.4L10 15.4l1.3 1.3L18 10z"/>
  </svg>`;

const labels = {
  es: { save: 'Guardar y continuar', draft: 'Guardar como borrador', delete: 'Eliminar cuenta', start: 'Empezar ahora', cancel: 'Cancelar' },
  en: { save: 'Save and continue', draft: 'Save as draft', delete: 'Delete account', start: 'Start now', cancel: 'Cancel' },
  ca: { save: 'Desa i continua', draft: 'Desa com a esborrany', delete: 'Elimina el compte', start: 'Comença ara', cancel: 'Cancel·la' },
} as const;

export const examples = (lang: keyof typeof labels) => {
  const l = labels[lang];
  return {
    primary: `<button type="submit" class="es-button">${l.save}</button>`,
    secondary: `<button type="button" class="es-button es-button--secondary">${l.draft}</button>`,
    warning: `<button type="submit" class="es-button es-button--warning">${l.delete}</button>`,
    start: `<a href="#" role="button" draggable="false" class="es-button es-button--start">
  ${l.start}
  ${arrow}
</a>`,
    inverse: `<button type="button" class="es-button es-button--inverse">${l.save}</button>`,
    group: `<div class="es-button-group">
  <button type="submit" class="es-button">${l.save}</button>
  <button type="button" class="es-button es-button--secondary">${l.draft}</button>
</div>`,
    groupLink: `<div class="es-button-group">
  <button type="submit" class="es-button es-button--warning">${l.delete}</button>
  <a class="es-link" href="#">${l.cancel}</a>
</div>`,
    lengths: `<div class="es-button-group">
  <button type="submit" class="es-button" lang="es">${labels.es.save}</button>
  <button type="submit" class="es-button" lang="en">${labels.en.save}</button>
  <button type="submit" class="es-button" lang="ca">${labels.ca.save}</button>
</div>`,
  };
};

export const copy = {
  es: {
    h1: 'Botón',
    lead: 'Usa un botón para ayudar a los usuarios a hacer algo, como enviar un formulario o empezar un servicio.',
    whenH: 'Cuándo usarlo',
    when: 'Usa un botón para la acción principal de una página, por ejemplo «Guardar y continuar» al final de cada paso de un formulario.',
    whenNotH: 'Cuándo no usarlo',
    whenNot: 'No uses un botón para ir a otra página. Usa un enlace. La excepción es el botón de inicio, que lleva al primer paso de un servicio.',
    howH: 'Cómo funciona',
    how: [
      'Escribe la etiqueta como un verbo que describe la acción: «Guardar y continuar», no «Siguiente» ni «Aceptar».',
      'Usa mayúscula solo en la primera palabra.',
      'Pon un solo botón principal por página. Si hay más acciones, usa el secundario.',
      'Alinea los botones a la izquierda, al final del contenido al que se refieren.',
    ],
    secondaryH: 'Botón secundario',
    secondary: 'Para acciones secundarias de la página. Ponlo después del botón principal.',
    warningH: 'Botón de advertencia',
    warning: 'Solo para acciones destructivas, que borran algo o no se pueden deshacer. Normalmente aparece en una página de confirmación. No lo uses solo para llamar la atención.',
    startH: 'Botón de inicio',
    start: 'Para empezar un servicio desde su página de inicio. Es un enlace con aspecto de botón. Se mantiene azul (no verde, como en GOV.UK) hasta que haya investigación con usuarios en España.',
    inverseH: 'Botón inverso',
    inverse: 'Sobre fondos oscuros, como el azul marino de la marca. Envuélvelo en un contenedor con la clase es-surface-inverse: el anillo de foco cambia a amarillo.',
    groupH: 'Agrupar botones',
    group: 'Usa es-button-group cuando haya dos o más acciones. En pantallas estrechas los botones pasan a la línea siguiente.',
    groupLink: 'Una acción que no es la principal, como «Cancelar», puede ser un enlace.',
    disabledH: 'No uses botones desactivados',
    disabled: 'Un botón desactivado no explica por qué no funciona, tiene poco contraste y algunos lectores de pantalla lo saltan. Deja que la persona pulse el botón y muestra un mensaje de error que diga qué tiene que corregir. Por eso el sistema no incluye un estado desactivado.',
    a11yH: 'Accesibilidad',
    a11y: [
      'El foco es un anillo oscuro de 3 px con un espacio blanco de 2 px por dentro. Sobre fondo oscuro el anillo es amarillo. Solo se muestra al navegar con teclado (:focus-visible).',
      'Todos los tipos miden 48 px de alto (62 px el de inicio), por encima de los 44 px recomendados para tocar.',
      'El contraste de todos los tipos es de 7:1 o más. Mira la página de color.',
      'Usa <button> para acciones y <a> para el botón de inicio. Si usas un enlace con aspecto de botón, añade role="button" y draggable="false".',
      'El icono de flecha es decorativo: lleva aria-hidden="true".',
      'En modo de alto contraste de Windows el borde transparente se hace visible, así que el botón sigue teniendo contorno.',
    ],
    lengthH: 'Prueba de longitud ES / EN / CAT',
    length: 'La misma acción en los tres idiomas. El ancho del botón se adapta a la etiqueta.',
    designH: 'Diseño y versión',
    version: 'Versión',
    penpot: 'Componente en Penpot',
    penpotLink: 'Button (Tipo × Estado, 15 variantes)',
    tokens: 'Tokens que usa',
    tested: 'Pruebas',
    testedText: 'axe en cada página y prueba de teclado en CI',
    research: 'Investigación con usuarios',
    researchText: 'Pendiente. No lo trates como estable hasta entonces.',
  },
  en: {
    h1: 'Button',
    lead: 'Use a button to help users do something, such as submit a form or start a service.',
    whenH: 'When to use this component',
    when: 'Use a button for the main action on a page, for example “Save and continue” at the end of each step of a form.',
    whenNotH: 'When not to use this component',
    whenNot: 'Do not use a button to go to another page. Use a link. The exception is the Start button, which takes users to the first step of a service.',
    howH: 'How it works',
    how: [
      'Write the label as a verb that describes the action: “Save and continue”, not “Next” or “OK”.',
      'Use sentence case.',
      'Have one primary button per page. Use the secondary button for other actions.',
      'Align buttons to the left, at the end of the content they act on.',
    ],
    secondaryH: 'Secondary button',
    secondary: 'For secondary actions on the page. Place it after the primary button.',
    warningH: 'Warning button',
    warning: 'Only for destructive actions that delete something or cannot be undone. It usually appears on a confirmation page. Do not use it just to draw attention.',
    startH: 'Start button',
    start: 'To start a service from its start page. It is a link that looks like a button. It stays blue (not green, as on GOV.UK) until there is research with users in Spain.',
    inverseH: 'Inverse button',
    inverse: 'On dark backgrounds, such as the brand navy. Wrap it in a container with the es-surface-inverse class: the focus ring turns yellow.',
    groupH: 'Grouping buttons',
    group: 'Use es-button-group when there are two or more actions. On narrow screens the buttons wrap onto the next line.',
    groupLink: 'An action that is not the main one, such as “Cancel”, can be a link.',
    disabledH: 'Do not use disabled buttons',
    disabled: 'A disabled button does not say why it does not work, has low contrast and some screen readers skip it. Let people press the button and show an error message that says what to fix. That is why the system has no disabled state.',
    a11yH: 'Accessibility',
    a11y: [
      'Focus is a 3 px dark ring with a 2 px white gap inside. On dark backgrounds the ring is yellow. It only shows when navigating by keyboard (:focus-visible).',
      'Every type is 48 px tall (62 px for Start), above the 44 px recommended for touch.',
      'Every type has a contrast of 7:1 or more. See the colour page.',
      'Use <button> for actions and <a> for the Start button. If you use a link styled as a button, add role="button" and draggable="false".',
      'The arrow icon is decorative: it has aria-hidden="true".',
      'In Windows high contrast mode the transparent border becomes visible, so the button keeps an outline.',
    ],
    lengthH: 'Length test ES / EN / CAT',
    length: 'The same action in the three languages. The button width follows the label.',
    designH: 'Design and version',
    version: 'Version',
    penpot: 'Penpot component',
    penpotLink: 'Button (Type × State, 15 variants)',
    tokens: 'Tokens used',
    tested: 'Tests',
    testedText: 'axe on every page and a keyboard test in CI',
    research: 'User research',
    researchText: 'Pending. Do not treat it as stable until then.',
  },
  ca: {
    h1: 'Botó',
    lead: 'Fes servir un botó per ajudar els usuaris a fer alguna cosa, com enviar un formulari o començar un servei.',
    whenH: 'Quan fer-lo servir',
    when: "Fes servir un botó per a l'acció principal d'una pàgina, per exemple «Desa i continua» al final de cada pas d'un formulari.",
    whenNotH: 'Quan no fer-lo servir',
    whenNot: "No facis servir un botó per anar a una altra pàgina. Fes servir un enllaç. L'excepció és el botó d'inici, que porta al primer pas d'un servei.",
    howH: 'Com funciona',
    how: [
      "Escriu l'etiqueta com un verb que descrigui l'acció: «Desa i continua», no «Següent» ni «D'acord».",
      'Fes servir majúscula només a la primera paraula.',
      'Posa un sol botó principal per pàgina. Per a la resta d’accions, fes servir el secundari.',
      'Alinea els botons a l’esquerra, al final del contingut al qual es refereixen.',
    ],
    secondaryH: 'Botó secundari',
    secondary: 'Per a accions secundàries de la pàgina. Posa’l després del botó principal.',
    warningH: "Botó d'advertència",
    warning: "Només per a accions destructives, que esborren alguna cosa o no es poden desfer. Normalment apareix en una pàgina de confirmació. No el facis servir només per cridar l'atenció.",
    startH: "Botó d'inici",
    start: "Per començar un servei des de la seva pàgina d'inici. És un enllaç amb aspecte de botó. Es manté blau (no verd, com a GOV.UK) fins que hi hagi recerca amb usuaris a Espanya.",
    inverseH: 'Botó invers',
    inverse: "Sobre fons foscos, com el blau marí de la marca. Embolcalla'l en un contenidor amb la classe es-surface-inverse: l'anell de focus passa a groc.",
    groupH: 'Agrupar botons',
    group: 'Fes servir es-button-group quan hi hagi dues accions o més. En pantalles estretes els botons passen a la línia següent.',
    groupLink: "Una acció que no és la principal, com «Cancel·la», pot ser un enllaç.",
    disabledH: 'No facis servir botons desactivats',
    disabled: "Un botó desactivat no explica per què no funciona, té poc contrast i alguns lectors de pantalla se'l salten. Deixa que la persona premi el botó i mostra un missatge d'error que digui què ha de corregir. Per això el sistema no inclou un estat desactivat.",
    a11yH: 'Accessibilitat',
    a11y: [
      "El focus és un anell fosc de 3 px amb un espai blanc de 2 px per dins. Sobre fons fosc l'anell és groc. Només es mostra en navegar amb teclat (:focus-visible).",
      "Tots els tipus fan 48 px d'alt (62 px el d'inici), per sobre dels 44 px recomanats per tocar.",
      'El contrast de tots els tipus és de 7:1 o més. Mira la pàgina de color.',
      "Fes servir <button> per a accions i <a> per al botó d'inici. Si fas servir un enllaç amb aspecte de botó, afegeix-hi role=\"button\" i draggable=\"false\".",
      'La icona de fletxa és decorativa: porta aria-hidden="true".',
      "En el mode d'alt contrast de Windows la vora transparent es fa visible, de manera que el botó continua tenint contorn.",
    ],
    lengthH: 'Prova de longitud ES / EN / CAT',
    length: "La mateixa acció en els tres idiomes. L'amplada del botó s'adapta a l'etiqueta.",
    designH: 'Disseny i versió',
    version: 'Versió',
    penpot: 'Component a Penpot',
    penpotLink: 'Button (Tipus × Estat, 15 variants)',
    tokens: 'Tokens que fa servir',
    tested: 'Proves',
    testedText: 'axe a cada pàgina i prova de teclat a la CI',
    research: 'Recerca amb usuaris',
    researchText: "Pendent. No el consideris estable fins aleshores.",
  },
} as const;

export const buttonTokens = [
  'color.action.primary.bg', 'color.action.primary.bg-hover', 'color.action.primary.text',
  'color.action.secondary.bg', 'color.action.secondary.bg-hover', 'color.action.secondary.border', 'color.action.secondary.text',
  'color.action.warning.bg', 'color.action.warning.bg-hover', 'color.action.warning.text',
  'color.action.inverse.bg', 'color.action.inverse.bg-hover', 'color.action.inverse.text',
  'color.focus.ring', 'color.focus.gap', 'color.focus.ring-inverse', 'focus.ring-width',
  'button.padding-x', 'button.padding-y', 'button.start.padding-x', 'button.start.padding-y',
  'button.gap', 'button.radius', 'button.border-width',
  'font.family.base', 'font.size.md', 'font.size.lg', 'font.weight.semibold', 'font.weight.bold',
];
