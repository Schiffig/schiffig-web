import { getCollection } from 'astro:content';
import { MEDIADATEN } from './site';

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

/**
 * Anzeigen, die am Build-Tag laufen (von ≤ heute ≤ bis, «bis» gilt inklusive)
 * und für den Platz gebucht sind. Die Reihenfolge wechselt mit jedem Neubau
 * (nach Datum), damit nicht immer dieselbe Firma zuoberst steht.
 */
export async function laufendeAnzeigen(platz: 'startseite' | 'artikel' | 'ausgabe', heute = new Date()) {
  const tag = new Date(heute.toISOString().slice(0, 10));
  const liste = (await getCollection('anzeigen')).filter(({ data: d }) => {
    if (!d.aktiv || !anzeigenPlaetze(d).includes(platz)) return false;
    return d.von <= tag && tag <= d.bis;
  });
  liste.sort((a, b) => a.id.localeCompare(b.id));
  const versatz = liste.length ? Math.floor(tag.valueOf() / 86400000) % liste.length : 0;
  return [...liste.slice(versatz), ...liste.slice(0, versatz)];
}

/** Plätze einer Anzeige: von Hand gewählt, sonst gemäss Format (MEDIADATEN). */
export function anzeigenPlaetze(d: { format?: string; plaetze?: string[] }): string[] {
  if (d.plaetze?.length) return d.plaetze;
  return MEDIADATEN.formate.find((f) => f.kurz === d.format)?.online ?? [];
}

/** Eine Anzeige für eine bestimmte Seite: gleichmässig verteilt, aber pro Seite stabil. */
export async function anzeigeFuer(platz: 'artikel' | 'ausgabe', seite: string) {
  const liste = await laufendeAnzeigen(platz);
  if (!liste.length) return undefined;
  let h = 0;
  for (const c of seite) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return liste[h % liste.length];
}

/** Link zur Firma mit Herkunftsangabe, damit die Firma in ihrer eigenen Statistik sieht, wer von SCHIFFIG kommt. */
export function anzeigenLink(link: string, id: string) {
  try {
    const u = new URL(link);
    if (!u.searchParams.has('utm_source')) {
      u.searchParams.set('utm_source', 'schiffig.ch');
      u.searchParams.set('utm_medium', 'anzeige');
      u.searchParams.set('utm_campaign', id);
    }
    return u.toString();
  } catch {
    return link;
  }
}

export function domainVon(link: string) {
  try { return new URL(link).hostname.replace(/^www\./, ''); } catch { return link; }
}
