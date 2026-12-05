// Texte statischer Seiten aus dem CMS (src/content/seiten/<name>.json).
import { getEntry } from 'astro:content';

export async function getSeite(name: string) {
  const e = await getEntry('seiten', name);
  if (!e) throw new Error(`Seite «${name}» fehlt in src/content/seiten`);
  return e.data;
}
