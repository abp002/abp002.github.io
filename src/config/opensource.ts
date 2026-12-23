import { contacto } from './marca';
import type { Idioma } from '../i18n/rutas';

// Proyectos de código abierto en los que contribuyo. Solo datos del repo
// (nombre, owner/repo y lenguaje): en lo público cuenta como trabajo en
// comunidad, nunca como «N PRs fusionados». El enlace lleva a mis PR en el
// repo de arriba (upstream), que es donde está la prueba. Solo entran repos
// donde ya hay código mío incorporado; los PR que siguen abiertos, no.
// La frase dice qué hice, como en el CV: el hecho, no la cuenta.
export interface RepoAbierto {
  nombre: string;
  repo: string;
  lenguaje: string;
  frase: Record<Idioma, string>;
  /** Si la prueba no es la lista de mis PR en el repo. */
  enlace?: string;
}

export const openSource: RepoAbierto[] = [
  // Toda la organización: el core, la documentación, UX y AI.
  {
    nombre: 'Symfony',
    repo: 'symfony/*',
    lenguaje: 'PHP',
    frase: {
      es: 'Correcciones en el núcleo, Symfony AI y Symfony UX, y documentación.',
      en: 'Fixes in the core, Symfony AI and Symfony UX, and documentation.',
    },
  },
  {
    nombre: 'PHP',
    repo: 'php/doc-en',
    lenguaje: 'Docs',
    frase: {
      es: 'Documentación oficial: errores y valores de retorno de las funciones.',
      en: 'Official documentation: errors and return values of functions.',
    },
  },
  {
    nombre: 'Apache DataFusion',
    repo: 'apache/datafusion',
    lenguaje: 'Rust',
    frase: {
      es: 'Correcciones en joins y el optimizador.',
      en: 'Fixes in joins and the optimizer.',
    },
  },
  {
    nombre: 'API Platform',
    repo: 'api-platform/core',
    lenguaje: 'PHP',
    frase: {
      es: 'Correcciones en OpenAPI y JSON Schema.',
      en: 'Fixes in OpenAPI and JSON Schema.',
    },
  },
];

const usuario = contacto.find((c) => c.etiqueta === 'GitHub')!.valor;
export const contribuciones = ({ repo, enlace }: RepoAbierto) => {
  if (enlace) return enlace;
  const [owner, nombre] = repo.split('/');
  return nombre === '*'
    ? `https://github.com/search?q=is%3Apr+author%3A${usuario}+org%3A${owner}&type=pullrequests`
    : `https://github.com/${repo}/pulls?q=author%3A${usuario}`;
};
