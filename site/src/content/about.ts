import type { Localised } from '../lib/i18n';

export const meta: Localised<{ title: string; description: string }> = {
  es: { title: 'Acerca de este proyecto', description: 'Quién hace .ES, qué es y qué no es: un proyecto personal e independiente, sin relación con el Gobierno de España.' },
  en: { title: 'About this project', description: 'Who makes .ES, what it is and what it is not: an independent personal project with no connection to the Government of Spain.' },
  ca: { title: 'Quant a aquest projecte', description: 'Qui fa .ES, què és i què no és: un projecte personal i independent, sense relació amb el Govern d’Espanya.' },
};

/** Each section: a heading and its paragraphs. "{author}" becomes a link to the author's GitHub profile. */
type Section = [heading: string, paragraphs: string[]];

export const copy: Localised<{ h1: string; lead: string; sections: Section[] }> = {
  es: {
    h1: 'Acerca de este proyecto',
    lead: '.ES es un proyecto personal e independiente. No es un sitio oficial y no tiene relación con el Gobierno de España ni con ningún organismo público.',
    sections: [
      ['Qué es', [
        '.ES explora cómo podría ser un sistema de diseño para los servicios digitales de la Administración General del Estado. Se inspira en sistemas públicos de otros países, como el GOV.UK Design System (Reino Unido), Designers Italia (Italia) y el Système de Design de l’État (Francia).',
      ]],
      ['Quién lo hace', [
        'Lo diseña y lo programa {author}, a título personal.',
      ]],
      ['Qué no es', [
        'Ningún organismo público lo ha encargado, revisado ni aprobado. Usar estos componentes no significa que un servicio cumpla ninguna norma oficial ni que tenga el respaldo de la Administración.',
      ]],
      ['El escudo y la identidad institucional', [
        'El escudo de España (Ley 33/1981, modelo oficial del Real Decreto 2964/1981) y el bloque «GOBIERNO DE ESPAÑA» solo aparecen dentro de los ejemplos de los componentes Cabecera y Pie de página, para mostrar cómo se verían en un servicio real. Este sitio no los usa como identidad propia.',
        'Un organismo que use estos componentes debe seguir sus propias normas de imagen institucional.',
      ]],
      ['Tus datos', [
        'Los formularios de los ejemplos no envían ni guardan nada. El sitio no usa cookies, analítica ni servicios de terceros.',
      ]],
      ['Contacto', [
        'Para comentarios o errores, escribe a {author} en GitHub. Si crees que algo de este sitio puede confundirse con un servicio oficial, avisa y se cambiará.',
      ]],
    ],
  },
  en: {
    h1: 'About this project',
    lead: '.ES is an independent personal project. It is not an official site and has no connection to the Government of Spain or any public body.',
    sections: [
      ['What it is', [
        ".ES explores what a design system for the digital services of Spain's central government (the Administración General del Estado) could look like. It draws on public design systems in other countries, such as the GOV.UK Design System (United Kingdom), Designers Italia (Italy) and the Système de Design de l’État (France).",
      ]],
      ['Who makes it', [
        'It is designed and built by {author}, in a personal capacity.',
      ]],
      ['What it is not', [
        'No public body has commissioned, reviewed or approved it. Using these components does not mean a service meets any official standard or is endorsed by the government.',
      ]],
      ['The coat of arms and the government identity', [
        'The coat of arms of Spain (Law 33/1981, official design in Royal Decree 2964/1981) and the “GOBIERNO DE ESPAÑA” lockup appear only inside the examples of the Header and Footer components, to show how they would look on a real service. This site does not use them as its own identity.',
        'Any public body using these components must follow its own institutional identity rules.',
      ]],
      ['Your data', [
        'The example forms do not send or store anything. The site uses no cookies, analytics or third-party services.',
      ]],
      ['Contact', [
        'For feedback or bugs, contact {author} on GitHub. If you think anything on this site could be mistaken for an official service, say so and it will be changed.',
      ]],
    ],
  },
  ca: {
    h1: 'Quant a aquest projecte',
    lead: '.ES és un projecte personal i independent. No és un lloc oficial i no té relació amb el Govern d’Espanya ni amb cap organisme públic.',
    sections: [
      ['Què és', [
        '.ES explora com podria ser un sistema de disseny per als serveis digitals de l’Administració General de l’Estat. S’inspira en sistemes públics d’altres països, com el GOV.UK Design System (Regne Unit), Designers Italia (Itàlia) i el Système de Design de l’État (França).',
      ]],
      ['Qui el fa', [
        'El dissenya i el programa {author}, a títol personal.',
      ]],
      ['Què no és', [
        'Cap organisme públic no l’ha encarregat, revisat ni aprovat. Fer servir aquests components no vol dir que un servei compleixi cap norma oficial ni que tingui el suport de l’Administració.',
      ]],
      ['L’escut i la identitat institucional', [
        'L’escut d’Espanya (Llei 33/1981, model oficial del Reial decret 2964/1981) i el bloc «GOBIERNO DE ESPAÑA» només apareixen dins dels exemples dels components Capçalera i Peu de pàgina, per mostrar com es veurien en un servei real. Aquest lloc no els fa servir com a identitat pròpia.',
        'Un organisme que faci servir aquests components ha de seguir les seves pròpies normes d’imatge institucional.',
      ]],
      ['Les teves dades', [
        'Els formularis dels exemples no envien ni desen res. El lloc no fa servir galetes, analítica ni serveis de tercers.',
      ]],
      ['Contacte', [
        'Per a comentaris o errors, escriu a {author} a GitHub. Si creus que alguna cosa d’aquest lloc es pot confondre amb un servei oficial, avisa i es canviarà.',
      ]],
    ],
  },
};
