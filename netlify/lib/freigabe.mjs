// Gemeinsame Hilfen für die Debatten-Freigabe per Link.
// Der Link enthält den Beitrag und eine Signatur (HMAC). Nur wer den Link aus der
// Redaktions-Mail hat, kann freigeben; verändern lässt sich der Inhalt nicht.
import { createHmac, timingSafeEqual } from 'node:crypto';

const b64 = (s) => Buffer.from(s).toString('base64url');
const unb64 = (s) => Buffer.from(s, 'base64url').toString('utf8');
const signiere = (daten, secret) => createHmac('sha256', secret).update(daten).digest('base64url');

/** Beitrag → Token «daten.signatur» */
export function erstelleToken(beitrag, secret) {
  const daten = b64(JSON.stringify(beitrag));
  return `${daten}.${signiere(daten, secret)}`;
}

/** Wie lange ein Freigabe-Link gilt. */
export const GUELTIG_TAGE = 30;

/** Token prüfen. Gibt den Beitrag zurück oder null, wenn der Link nicht stimmt oder abgelaufen ist. */
export function pruefeToken(token, secret) {
  const [daten, sig] = String(token || '').split('.');
  if (!daten || !sig || !secret) return null;
  const soll = Buffer.from(signiere(daten, secret));
  const ist = Buffer.from(sig);
  if (soll.length !== ist.length || !timingSafeEqual(soll, ist)) return null;
  try {
    const b = JSON.parse(unb64(daten));
    if (b.bis && Date.now() > b.bis) return { ...b, abgelaufen: true };
    return b;
  } catch {
    return null;
  }
}

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** Einfache Seite im SCHIFFIG-Look für die Antworten der Funktion. */
export function seite(titel, inhalt, status = 200) {
  return {
    statusCode: status,
    headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex', 'cache-control': 'no-store' },
    body: `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titel)} · SCHIFFIG</title>
<style>body{font:17px/1.55 system-ui,sans-serif;background:#FBFAF7;color:#1d2731;margin:0}main{max-width:640px;margin:0 auto;padding:40px 20px}
h1{color:#063D64;font-size:1.7rem;line-height:1.2}.kicker{font-size:.75rem;letter-spacing:.12em;text-transform:uppercase;color:#063D64;font-weight:700}
blockquote{margin:20px 0;padding:16px 18px;background:#fff;border-left:3px solid #063D64;white-space:pre-wrap}
.meta{color:#5b6670;font-size:.9rem}button,.button{display:inline-block;background:#063D64;color:#fff;border:0;padding:14px 22px;font:600 1rem system-ui,sans-serif;cursor:pointer;text-decoration:none}
a{color:#063D64}</style></head><body><main><p class="kicker">SCHIFFIG · Debatte</p>${inhalt}</main></body></html>`,
  };
}
