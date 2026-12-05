// Die Themengruppen aus dem CMS (src/content/themen/*.md), sortiert nach «reihenfolge».
// Die Seiten selbst liegen als Dateien in src/pages/themen/<slug>.astro.
import { getCollection, getEntry } from 'astro:content';

export async function getThemen() {
  const alle = await getCollection('themen');
  return alle
    .sort((a, b) => a.data.reihenfolge - b.data.reihenfolge)
    .map(t => ({ slug: t.id.replace(/\.md$/, ''), name: t.data.title, href: `/themen/${t.id.replace(/\.md$/, '')}`, img: t.data.bild, kurz: t.data.kurz, badge: t.data.badge }));
}

export async function getThema(slug: string) {
  const e = await getEntry('themen', slug);
  if (!e) throw new Error(`Themengruppe «${slug}» fehlt in src/content/themen`);
  return e;
}
