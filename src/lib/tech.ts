import {
  siArcgis, siBootstrap, siCss, siDocker, siElasticsearch, siGit, siGo, siGsap, siHtml5, siJavascript, siLaravel,
  siLeaflet, siMysql, siNestjs, siNodedotjs, siPhp, siPostgresql, siReact, siRedis, siTailwindcss, siThreedotjs,
  siTypescript,
} from 'simple-icons';

/** Ikon per teknologi. Cari nama ikon lain di https://simpleicons.org */
export const icons: Record<string, { path: string; hex: string }> = {
  ArcGIS: siArcgis,
  Bootstrap: siBootstrap,
  CSS: siCss,
  Docker: siDocker,
  Elasticsearch: siElasticsearch,
  Git: siGit,
  Go: siGo,
  GSAP: siGsap,
  HTML: siHtml5,
  JavaScript: siJavascript,
  Laravel: siLaravel,
  Leaflet: siLeaflet,
  MySQL: siMysql,
  NestJS: siNestjs,
  'Node.js': siNodedotjs,
  PHP: siPhp,
  PostgreSQL: siPostgresql,
  React: siReact,
  Redis: siRedis,
  'Tailwind CSS': siTailwindcss,
  'Three.js': siThreedotjs,
  TypeScript: siTypescript,
};

/** Kartu tech stack di bawah hero. Lebar tiap kartu mengikuti urutannya; lihat `widths` di TechStack.tsx. */
export const stack = [
  { group: 'Frontend', items: ['React', 'Tailwind CSS', 'Bootstrap', 'HTML', 'CSS'] },
  { group: 'Bahasa', items: ['PHP', 'JavaScript', 'TypeScript', 'Go'] },
  { group: 'Backend', items: ['Laravel', 'Node.js', 'NestJS'] },
  { group: 'Tools', items: ['Git', 'Docker'] },
  { group: 'Database', items: ['MySQL', 'PostgreSQL', 'Redis', 'Elasticsearch'] },
  { group: 'Peta', items: ['ArcGIS', 'Leaflet'] },
];
