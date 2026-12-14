import type { ComponentDoc } from '../../lib/components';

const ex = (hidden: string, text: string) => `<div class="es-warning-text">
  <span class="es-warning-text__icon" aria-hidden="true">!</span>
  <strong class="es-warning-text__text">
    <span class="es-visually-hidden">${hidden}</span>
    ${text}
  </strong>
</div>`;

export const component: ComponentDoc = {
  id: 'warning-text',
  version: '0.1.0',
  penpot: ['Warning text'],
  slugs: { es: 'texto-de-advertencia', en: 'warning-text', ca: 'text-dadvertencia' },
  name: { es: 'Texto de advertencia', en: 'Warning text', ca: "Text d'advertència" },
  description: {
    es: 'Usa el texto de advertencia para avisar de algo importante que la persona necesita saber antes de seguir.',
    en: 'Use warning text to tell people about something important they need to know before they continue.',
    ca: "Fes servir el text d'advertència per avisar d'una cosa important que la persona ha de saber abans de continuar.",
  },
  tokens: [
    'color.text.primary', 'color.text.inverse', 'font.family.base', 'font.size.md', 'font.size.lg', 'font.weight.bold',
    'spacing.4', 'spacing.6', 'border.width.default',
  ],
  body: {
    es: [
      { type: 'example', id: 'warning-text-default', html: ex('Advertencia', 'Necesitas tu DNI o NIE en vigor para acceder.') },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Para algo con consecuencias serias si la persona no lo tiene en cuenta: una sanción, perder un derecho o un plazo que no se puede ampliar.' },
        dont: { title: 'Cuándo no usarlo', text: 'No lo uses para información útil pero no crítica: usa el texto destacado. Si aparece demasiado, la gente deja de leerlo.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Escribe un mensaje corto y directo. Di qué pasa y qué tiene que hacer la persona.',
        'Ponlo cerca de la acción a la que afecta, no al final de la página.',
        'Usa uno por página como mucho.',
      ] },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'El icono «!» es decorativo y está oculto para los lectores de pantalla.',
        'Antes del mensaje hay un texto oculto, «Advertencia», que sí se lee. Así el aviso no depende solo del icono.',
        'Traduce ese texto oculto al idioma de la página.',
      ] },
    ],
    en: [
      { type: 'example', id: 'warning-text-default', html: ex('Warning', 'You need a valid ID card or foreigner identity number (NIE) to sign in.') },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'For something with serious consequences if people miss it: a fine, losing a right, or a deadline that cannot be extended.' },
        dont: { title: 'When not to use this component', text: 'Do not use it for useful but non-critical information: use inset text. If it appears too often, people stop reading it.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'Write a short, direct message. Say what happens and what the person needs to do.',
        'Put it near the action it affects, not at the end of the page.',
        'Use one per page at most.',
      ] },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'The “!” icon is decorative and hidden from screen readers.',
        'Before the message there is hidden text, “Warning”, that screen readers do read. This way the warning does not rely on the icon alone.',
        'Translate the hidden text into the language of the page.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'warning-text-default', html: ex('Advertència', "Necessites el DNI o el NIE vigent per accedir-hi.") },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: "Per a una cosa amb conseqüències serioses si la persona no la té en compte: una sanció, perdre un dret o un termini que no es pot ampliar." },
        dont: { title: 'Quan no fer-lo servir', text: "No el facis servir per a informació útil però no crítica: fes servir el text destacat. Si apareix massa, la gent deixa de llegir-lo." } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        "Escriu un missatge curt i directe. Digues què passa i què ha de fer la persona.",
        "Posa'l a prop de l'acció a la qual afecta, no al final de la pàgina.",
        "Fes-ne servir un per pàgina com a màxim.",
      ] },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        "La icona «!» és decorativa i està amagada per als lectors de pantalla.",
        "Abans del missatge hi ha un text amagat, «Advertència», que sí que es llegeix. Així l'avís no depèn només de la icona.",
        "Tradueix aquest text amagat a la llengua de la pàgina.",
      ] },
    ],
  },
};
