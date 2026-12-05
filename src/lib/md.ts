// Markdown aus dem CMS (Textfelder) in HTML umwandeln.
import { marked } from 'marked';

marked.setOptions({ gfm: true, breaks: false });
// Externe Links öffnen wie bisher in einem neuen Tab.
marked.use({
  renderer: {
    link(href: string, title: string | null | undefined, text: string) {
      const extern = /^https?:\/\//.test(href);
      return `<a href="${href}"${title ? ` title="${title}"` : ''}${extern ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
    },
  },
});

/** Ganze Absätze, Listen, Links usw. */
export const md = (s: string | undefined): string => (s ? (marked.parse(s, { async: false }) as string) : '');
/** Nur Inline-Formatierung (kein umschliessendes <p>). */
export const mdInline = (s: string | undefined): string => (s ? (marked.parseInline(s, { async: false }) as string) : '');
