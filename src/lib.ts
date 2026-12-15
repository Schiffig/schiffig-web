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
