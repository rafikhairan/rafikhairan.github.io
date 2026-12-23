import { getCollection, getEntry } from 'astro:content';
import type { Lang } from '@/i18n';

/** Terjemahan wajib ada; build sengaja gagal supaya halaman Inggris tidak diam-diam berisi bahasa Indonesia. */
const missing = (file: string): never => {
  throw new Error(`Terjemahan belum ada: src/content/${file}`);
};

/** Project terurut. Gambar, teknologi, dan urutan selalu dari index.md; teksnya dari en.md untuk bahasa Inggris. */
export async function getProjects(lang: Lang) {
  const projects = (await getCollection('projects')).sort((a, b) => b.data.order - a.data.order);
  return Promise.all(
    projects.map(async (project) => {
      if (lang === 'id') return { id: project.id, data: project.data, entry: project };
      const en = (await getEntry('projectsEn', project.id)) ?? missing(`projects/${project.id}/en.md`);
      const { galleryAlt, ...text } = en.data;
      if (galleryAlt.length !== project.data.gallery.length) {
        throw new Error(`projects/${project.id}/en.md: jumlah galleryAlt harus sama dengan jumlah gambar di index.md`);
      }
      const gallery = project.data.gallery.map((g, i) => ({ ...g, alt: galleryAlt[i] }));
      return { id: project.id, data: { ...project.data, ...text, gallery }, entry: en };
    }),
  );
}
export type Project = Awaited<ReturnType<typeof getProjects>>[number];

export async function getJobs(lang: Lang) {
  const jobs = (await getCollection('experience')).sort((a, b) => +b.data.start - +a.data.start);
  const titles = new Map((await getProjects(lang)).map((p) => [p.id, p.data.title]));
  return Promise.all(
    jobs.map(async (job) => {
      const en = lang === 'en' ? ((await getEntry('experienceEn', job.id)) ?? missing(`experience/en/${job.id}.md`)) : undefined;
      const html = (en ?? job).rendered?.html ?? '';
      const points = [...html.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
      const ids = job.data.projects;
      if (ids.length !== 1 && ids.length !== points.length) {
        throw new Error(`experience/${job.id}.md (${lang}): isi satu project, atau satu project untuk tiap poin`);
      }
      const projects = ids.map(({ id }, i) => {
        const title = titles.get(id);
        if (!title) throw new Error(`experience/${job.id}.md: project "${id}" tidak ada`);
        return { id, title, points: ids.length === 1 ? points : [points[i]] };
      });
      return { data: { ...job.data, ...en?.data }, projects };
    }),
  );
}
