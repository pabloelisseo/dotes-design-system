import type { ComponentDoc } from '../../lib/components';

const ex = (summary: string, text: string) => `<details class="es-details">
  <summary class="es-details__summary">
    <span class="es-details__summary-text">${summary}</span>
  </summary>
  <div class="es-details__text">
    ${text}
  </div>
</details>`;

export const component: ComponentDoc = {
  id: 'details',
  version: '0.1.0',
  penpot: ['Details'],
  slugs: { es: 'detalles', en: 'details', ca: 'detalls' },
  name: { es: 'Detalles', en: 'Details', ca: 'Detalls' },
  description: {
    es: 'Usa el componente de detalles para que la persona despliegue información que solo necesitan algunas personas.',
    en: 'Use the details component to let people open information that only some of them need.',
    ca: 'Fes servir el component de detalls perquè la persona desplegui informació que només necessiten algunes persones.',
  },
  tokens: [
    'color.text.primary', 'color.link.default', 'color.link.hover', 'color.link.focus-bg', 'color.link.focus-text',
    'color.border.subtle', 'accent.border-width', 'border.width.thick', 'focus.ring-width', 'font.family.base', 'font.size.md',
    'spacing.2', 'spacing.3', 'spacing.4', 'spacing.6',
  ],
  body: {
    es: [
      { type: 'example', id: 'details-default', html: ex('¿No tienes certificado digital?', 'Puedes identificarte con Cl@ve PIN o acudir a una oficina presencial.') },
      { type: 'dodont',
        do: { title: 'Cuándo usarlo', text: 'Para ayuda o explicaciones que solo necesitan algunas personas, como otra forma de identificarse.' },
        dont: { title: 'Cuándo no usarlo', text: 'No escondas información que todo el mundo necesita para completar la tarea. Si es importante, déjala a la vista.' } },
      { type: 'h2', text: 'Cómo funciona' },
      { type: 'list', items: [
        'Usa los elementos nativos details y summary. Funcionan sin JavaScript.',
        'Escribe el resumen como una pregunta o una frase corta que diga qué hay dentro.',
        'Cerrado, el triángulo apunta a la derecha. Abierto, apunta hacia abajo y el contenido aparece con una barra gris a la izquierda.',
        'Está cerrado por defecto. Añade el atributo open solo si quieres que empiece abierto.',
      ] },
      { type: 'h2', text: 'Accesibilidad' },
      { type: 'list', items: [
        'El resumen recibe el foco con el tabulador y se abre o se cierra con Intro o con Espacio.',
        'Los lectores de pantalla anuncian si está desplegado o plegado.',
        'No pongas enlaces, botones ni encabezados dentro del resumen.',
      ] },
    ],
    en: [
      { type: 'example', id: 'details-default', html: ex("Don’t have a digital certificate?", 'You can sign in with Cl@ve PIN or go to an office in person.') },
      { type: 'dodont',
        do: { title: 'When to use this component', text: 'For help or explanations that only some people need, such as another way to prove who you are.' },
        dont: { title: 'When not to use this component', text: 'Do not hide information that everyone needs to complete the task. If it is important, keep it visible.' } },
      { type: 'h2', text: 'How it works' },
      { type: 'list', items: [
        'It uses the native details and summary elements. They work without JavaScript.',
        'Write the summary as a question or a short phrase that says what is inside.',
        'When closed, the triangle points right. When open, it points down and the content shows with a grey bar on its left.',
        'It is closed by default. Add the open attribute only if you want it to start open.',
      ] },
      { type: 'h2', text: 'Accessibility' },
      { type: 'list', items: [
        'The summary gets focus with the Tab key and opens or closes with Enter or Space.',
        'Screen readers announce whether it is expanded or collapsed.',
        'Do not put links, buttons or headings inside the summary.',
      ] },
    ],
    ca: [
      { type: 'example', id: 'details-default', html: ex('No tens certificat digital?', "Pots identificar-te amb Cl@ve PIN o anar a una oficina presencial.") },
      { type: 'dodont',
        do: { title: 'Quan fer-lo servir', text: "Per a ajuda o explicacions que només necessiten algunes persones, com una altra manera d'identificar-se." },
        dont: { title: 'Quan no fer-lo servir', text: "No amaguis informació que tothom necessita per completar la tasca. Si és important, deixa-la a la vista." } },
      { type: 'h2', text: 'Com funciona' },
      { type: 'list', items: [
        'Fa servir els elements nadius details i summary. Funcionen sense JavaScript.',
        "Escriu el resum com una pregunta o una frase curta que digui què hi ha a dins.",
        "Tancat, el triangle apunta a la dreta. Obert, apunta cap avall i el contingut apareix amb una barra grisa a l'esquerra.",
        "Està tancat per defecte. Afegeix l'atribut open només si vols que comenci obert.",
      ] },
      { type: 'h2', text: 'Accessibilitat' },
      { type: 'list', items: [
        "El resum rep el focus amb el tabulador i s'obre o es tanca amb Retorn o amb Espai.",
        'Els lectors de pantalla anuncien si està desplegat o plegat.',
        "No posis enllaços, botons ni encapçalaments dins del resum.",
      ] },
    ],
  },
};
