// Läuft automatisch bei jeder (nicht als Spam erkannten) Formular-Einsendung.
// Für das Formular «debatte»: Mail an die Redaktion mit Freigabe-Link (über Brevo).
// Nötige Umgebungsvariablen in Netlify: BREVO_API_KEY, FREIGABE_SECRET, MAIL_AN, MAIL_VON
import { erstelleToken, esc, GUELTIG_TAGE } from '../lib/freigabe.mjs';

/** Typische Spam-Merkmale: viele Links, Links im Namen, fremde Schriftsysteme in grosser Menge. */
function wirktWieSpam(b) {
  const links = (b.text.match(/https?:\/\/|www\./gi) || []).length;
  if (links > 2) return 'mehr als zwei Links';
  if (/https?:\/\/|www\.|<a\s/i.test(b.name + b.ort)) return 'Link im Namen oder Ort';
  if (/\[url=|<a\s+href/i.test(b.text)) return 'Link-Code im Text';
  return '';
}

export const handler = async (event) => {
  const { payload } = JSON.parse(event.body || '{}');
  if (payload?.form_name !== 'debatte') return { statusCode: 200, body: 'ok' };

  const { BREVO_API_KEY, FREIGABE_SECRET, MAIL_AN, MAIL_VON, URL } = process.env;
  if (!BREVO_API_KEY || !FREIGABE_SECRET || !MAIL_AN || !MAIL_VON) {
    console.warn('Freigabe-Mail nicht gesendet: Umgebungsvariablen fehlen');
    return { statusCode: 200, body: 'ok' };
  }

  const d = payload.data || {};
  const beitrag = {
    debatte: String(d.debatte || '').replace(/[^a-z0-9-]/gi, ''),
    name: String(d.name || '').trim().slice(0, 80),
    ort: String(d.ort || '').trim().slice(0, 80),
    text: String(d.text || '').trim().slice(0, 2000),
    datum: (payload.created_at || new Date().toISOString()).slice(0, 10),
    bis: Date.now() + GUELTIG_TAGE * 86400000,
  };
  if (!beitrag.debatte || !beitrag.name || beitrag.text.length < 50) {
    console.warn('Beitrag unvollständig, keine Freigabe-Mail');
    return { statusCode: 200, body: 'ok' };
  }

  const spam = wirktWieSpam(beitrag);
  if (spam) {
    console.warn('Beitrag wirkt wie Spam (' + spam + '), keine Freigabe-Mail');
    return { statusCode: 200, body: 'ok' };
  }

  const link = `${URL || 'https://schiffig-web.netlify.app'}/.netlify/functions/freigeben?t=${erstelleToken(beitrag, FREIGABE_SECRET)}`;
  const html = `
<p style="font:13px sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#063D64"><b>Neuer Beitrag zur Debatte</b></p>
<h2 style="font-family:sans-serif;color:#063D64">${esc(d.frage || beitrag.debatte)}</h2>
<table style="font:15px sans-serif;border-collapse:collapse">
<tr><td style="padding:4px 16px 4px 0;color:#666">Name</td><td>${esc(beitrag.name)}</td></tr>
<tr><td style="padding:4px 16px 4px 0;color:#666">Ort</td><td>${esc(beitrag.ort) || '–'}</td></tr>
<tr><td style="padding:4px 16px 4px 0;color:#666">E-Mail</td><td>${esc(d.mail)}</td></tr>
<tr><td style="padding:4px 16px 4px 0;color:#666"><b>Abo-Nummer</b></td><td><b>${esc(d.abo)}</b></td></tr>
</table>
<blockquote style="margin:20px 0;padding:14px 16px;border-left:3px solid #063D64;background:#f4f6f8;font:16px/1.5 Georgia,serif;white-space:pre-wrap">${esc(beitrag.text)}</blockquote>
<p style="font:15px sans-serif">Abo-Nummer geprüft? Dann:</p>
<p><a href="${link}" style="display:inline-block;background:#063D64;color:#fff;padding:12px 20px;font:600 15px sans-serif;text-decoration:none">Beitrag freigeben</a></p>
<p style="font:13px sans-serif;color:#666">Nicht freigeben: diese Mail einfach ignorieren. Veröffentlicht werden nur Name, Ort, Datum und Text. Der Link gilt ${GUELTIG_TAGE} Tage.</p>`;

  const antwort = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { email: MAIL_VON, name: 'SCHIFFIG Webseite' },
      to: [{ email: MAIL_AN }],
      ...(d.mail ? { replyTo: { email: String(d.mail) } } : {}),
      subject: `Debatte: neuer Beitrag von ${beitrag.name}`,
      htmlContent: html,
    }),
  });
  if (!antwort.ok) console.error('Brevo-Fehler', antwort.status, await antwort.text());
  return { statusCode: 200, body: 'ok' };
};
