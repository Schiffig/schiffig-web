// Newsletter-Anmeldung über die Brevo-API (Double Opt-in).
// Vorteil gegenüber dem Brevo-Formular: Nach dem Klick in der Bestätigungsmail
// landet man auf unserer deutschen Seite /danke/?art=bestaetigt.
//
// Umgebungsvariablen in Netlify:
//   BREVO_API_KEY          API-Schlüssel (schon vorhanden)
//   BREVO_LISTE_ID         Nummer der Newsletter-Liste in Brevo
//   BREVO_DOI_TEMPLATE_ID  Nummer der Bestätigungsmail-Vorlage (Double Opt-in)
// Fehlen Liste oder Vorlage, wird wie bisher an das Brevo-Formular weitergeleitet.
import { NEWSLETTER_FORMULAR } from '../lib/newsletter-formular.mjs';

const json = (status, daten) => ({
  statusCode: status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  body: JSON.stringify(daten),
});

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Nur POST' };

  const roh = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString() : event.body || '';
  const f = new URLSearchParams(roh);
  const willJson = (event.headers.accept || '').includes('application/json');
  const basis = process.env.URL || 'https://schiffig-web.netlify.app';
  const antwort = (ok, fehler) =>
    willJson
      ? json(ok ? 200 : 400, ok ? { success: true } : { success: false, errors: { EMAIL: fehler } })
      : ok
        ? { statusCode: 303, headers: { location: `${basis}/danke/?art=newsletter` }, body: '' }
        : { statusCode: 400, headers: { 'content-type': 'text/plain; charset=utf-8' }, body: fehler };

  // Spam-Falle: Bots füllen das versteckte Feld aus. Freundlich «ok» sagen, nichts tun.
  if (f.get('email_address_check')) return antwort(true);

  const email = (f.get('EMAIL') || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200)
    return antwort(false, 'Bitte geben Sie eine gültige E-Mail-Adresse ein.');
  if (f.get('OPT_IN') !== '1')
    return antwort(false, 'Bitte bestätigen Sie mit dem Häkchen, dass Sie den Newsletter erhalten möchten.');

  const { BREVO_API_KEY, BREVO_LISTE_ID, BREVO_DOI_TEMPLATE_ID } = process.env;
  const liste = Number(BREVO_LISTE_ID);
  const vorlage = Number(BREVO_DOI_TEMPLATE_ID);

  if (!BREVO_API_KEY || !liste || !vorlage) {
    // Übergangslösung: wie bisher an das Brevo-Formular weitergeben.
    const r = await fetch(NEWSLETTER_FORMULAR, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' },
      body: new URLSearchParams({ EMAIL: email, OPT_IN: '1', email_address_check: '', locale: 'de' }),
    });
    const j = await r.json().catch(() => ({}));
    return j.success ? antwort(true) : antwort(false, Object.values(j.errors || {}).join(' ') || 'Das hat leider nicht geklappt. Bitte versuchen Sie es später nochmals.');
  }

  const r = await fetch('https://api.brevo.com/v3/contacts/doubleOptinConfirmation', {
    method: 'POST',
    headers: { 'api-key': BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      email,
      includeListIds: [liste],
      templateId: vorlage,
      redirectionUrl: `${basis}/danke/?art=bestaetigt`,
    }),
  });
  if (r.ok) return antwort(true);

  console.warn('Brevo Double Opt-in fehlgeschlagen', r.status, await r.text().catch(() => ''));
  return antwort(false, 'Das hat leider nicht geklappt. Bitte versuchen Sie es später nochmals.');
};
