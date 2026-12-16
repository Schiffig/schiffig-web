// Freigabe-Link aus der Redaktions-Mail.
// GET: zeigt den Beitrag mit dem Knopf «Jetzt veröffentlichen» (Mailprogramme öffnen Links
//      manchmal automatisch zur Prüfung – darum wird erst beim Klick auf den Knopf veröffentlicht).
// POST: schreibt den Beitrag in src/content/debatte/<id>.md auf GitHub. Netlify baut neu.
// Nötige Umgebungsvariablen: FREIGABE_SECRET, GITHUB_TOKEN (optional GITHUB_REPO)
import YAML from 'yaml';
import { pruefeToken, esc, seite } from '../lib/freigabe.mjs';

const ungueltig = () =>
  seite('Link ungültig', '<h1>Dieser Freigabe-Link ist ungültig.</h1><p>Bitte den Link direkt aus der Mail öffnen.</p>', 400);

export const handler = async (event) => {
  const { FREIGABE_SECRET, GITHUB_TOKEN, GITHUB_REPO = 'Schiffig/schiffig-web' } = process.env;
  const token =
    event.httpMethod === 'POST'
      ? new URLSearchParams(event.isBase64Encoded ? Buffer.from(event.body, 'base64').toString() : event.body).get('t')
      : event.queryStringParameters?.t;
  const b = pruefeToken(token, FREIGABE_SECRET);
  if (!b) return ungueltig();
  if (b.abgelaufen)
    return seite('Link abgelaufen', '<h1>Dieser Freigabe-Link ist abgelaufen.</h1><p>Freigabe-Links gelten 30 Tage. Den Beitrag bei Bedarf im CMS von Hand eintragen.</p>', 410);

  const vorschau = `<blockquote>${esc(b.text)}</blockquote><p class="meta">${esc(b.name)}${b.ort ? ', ' + esc(b.ort) : ''} · ${esc(b.datum)}</p>`;

  if (event.httpMethod !== 'POST') {
    return seite(
      'Beitrag freigeben',
      `<h1>Beitrag freigeben?</h1>${vorschau}
<form method="post"><input type="hidden" name="t" value="${esc(token)}"><button type="submit">Jetzt veröffentlichen</button></form>`,
    );
  }

  if (!GITHUB_TOKEN) return seite('Fehler', '<h1>Freigabe ist noch nicht eingerichtet.</h1><p>GITHUB_TOKEN fehlt in Netlify.</p>', 500);
  const pfad = `src/content/debatte/${b.debatte}.md`;
  const api = `https://api.github.com/repos/${GITHUB_REPO}/contents/${pfad}`;
  const kopf = { authorization: `Bearer ${GITHUB_TOKEN}`, accept: 'application/vnd.github+json', 'user-agent': 'schiffig-freigabe' };

  // Zweimal versuchen, falls gleichzeitig jemand anderes etwas geändert hat
  for (let versuch = 0; versuch < 2; versuch++) {
    const r = await fetch(`${api}?ref=main`, { headers: kopf });
    if (r.status === 404) return seite('Nicht gefunden', '<h1>Diese Debatte gibt es nicht mehr.</h1>', 404);
    if (!r.ok) return seite('Fehler', `<h1>GitHub antwortet nicht (${r.status}).</h1><p>Bitte später nochmals versuchen.</p>`, 502);
    const datei = await r.json();
    const text = Buffer.from(datei.content, 'base64').toString('utf8');
    const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!m) return seite('Fehler', '<h1>Die Debatten-Datei hat ein unerwartetes Format.</h1>', 500);

    const daten = YAML.parse(m[1]) || {};
    if (daten.status === 'geschlossen') return seite('Debatte geschlossen', '<h1>Diese Debatte ist geschlossen.</h1><p>Es werden keine Beiträge mehr freigegeben.</p>', 409);
    const liste = Array.isArray(daten.beitraege) ? daten.beitraege : [];
    if (liste.some((x) => x.name === b.name && String(x.text).trim() === b.text)) {
      return seite('Schon freigegeben', `<h1>Dieser Beitrag ist bereits freigegeben.</h1>${vorschau}<p><a href="/debatte/${esc(b.debatte)}/">Zur Debatte</a></p>`);
    }
    const neu = { name: b.name, ...(b.ort ? { ort: b.ort } : {}), datum: b.datum, text: b.text };
    daten.beitraege = [...liste, neu];
    const inhalt = `---\n${YAML.stringify(daten, { lineWidth: 0 })}---\n${m[2]}`;

    const w = await fetch(api, {
      method: 'PUT',
      headers: { ...kopf, 'content-type': 'application/json' },
      body: JSON.stringify({
        message: `Debatte: Beitrag von ${b.name} freigegeben`,
        content: Buffer.from(inhalt).toString('base64'),
        sha: datei.sha,
        branch: 'main',
      }),
    });
    if (w.ok) {
      return seite(
        'Freigegeben',
        `<h1>Freigegeben.</h1><p>Der Beitrag erscheint in 1–2 Minuten auf der Webseite.</p>${vorschau}<p><a class="button" href="/debatte/${esc(b.debatte)}/">Zur Debatte</a></p>`,
      );
    }
    if (w.status !== 409) return seite('Fehler', `<h1>Speichern hat nicht geklappt (${w.status}).</h1><p>Bitte später nochmals versuchen.</p>`, 502);
  }
  return seite('Fehler', '<h1>Speichern hat nicht geklappt.</h1><p>Bitte nochmals versuchen.</p>', 502);
};
