import { getCollection } from 'astro:content';

/** Ausgaben ohne Entwürfe, neueste zuerst. */
export async function alleAusgaben() {
  return (await getCollection('ausgaben', ({ data }) => import.meta.env.DEV || !data.entwurf)).sort(
    (a, b) => b.data.nummer - a.data.nummer,
  );
}

/** Blog-Artikel ohne Entwürfe, neueste zuerst. */
export async function alleArtikel() {
  return (await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.entwurf)).sort(
    (a, b) => b.data.datum.valueOf() - a.data.datum.valueOf(),
  );
}

/**
 * Sperrfrist: Ganze Ausgaben werden erst zwei Jahre nach Erscheinen frei
 * zugänglich gemacht. Vorher zeigt die Seite nur Teaser, damit das Heft
 * seinen Wert behält. Dieselbe Regel gilt in astro.config.mjs für die PDFs.
 */
export const SPERRFRIST_JAHRE = 2;

export function freigabeDatum(erschienen: Date) {
  const d = new Date(erschienen);
  d.setFullYear(d.getFullYear() + SPERRFRIST_JAHRE);
  return d;
}

/** Ist die ganze Ausgabe (Stand: Zeitpunkt des Builds) frei zugänglich? */
export function istFrei(erschienen: Date, heute = new Date()) {
  return freigabeDatum(erschienen) <= heute;
}
