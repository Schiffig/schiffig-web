/** Zentrale Angaben der Webseite. Hier ändern, nicht in den Seiten. */
export const SITE = {
  name: 'SCHIFFIG',
  untertitel: 'Das Schweizer Schiffsmagazin',
  beschreibung:
    'SCHIFFIG – Das Schweizer Schiffsmagazin. Vier Ausgaben pro Jahr über Schifffahrt auf Schweizer Seen und Flüssen.',
  url: 'https://schiffig.ch',
};

/**
 * Newsletter: Formular-Adresse aus Brevo («Formulare» → Formular → «Einbetten»:
 * die URL im action-Attribut, z. B. https://xxxx.sibforms.com/serve/…).
 * Leer = das Anmeldefeld zeigt «öffnet mit dem Start des Newsletters».
 */
/** Newsletter-Anmeldung läuft über unsere Netlify-Funktion (netlify/functions/newsletter.mjs). */
export const NEWSLETTER_ACTION = '/.netlify/functions/newsletter';

export const NAV = [
  { href: '/ausgabe', label: 'Aktuelle Ausgabe' },
  { href: '/archiv', label: 'Archiv' },
  { href: '/blog', label: 'Blog' },
  { href: '/debatte', label: 'Debatte' },
  { href: '/redaktion', label: 'Redaktion' },
  { href: '/herausgeber', label: 'Herausgeber' },
];

export const NAV_SERVICE = [
  { href: '/abonnieren', label: 'Abonnieren' },
  { href: '/werben', label: 'Werben' },
  { href: '/kontakt', label: 'Kontakt' },
];

/** Abo-Preise gemäss Impressum (Stand 4/2026). Abo-Verwaltung: Weber Verlag AG, Thun. */
/** Abo-Seite beim Weber Verlag. Alle Bestell- und Abo-Buttons führen hierhin. */
export const ABO_SHOP = 'https://weberverlag.ch/pages/schiffig';
export const ABOS = [
  { name: 'Jahres-Abo Schweiz und Deutschland', preis: 45, einheit: 'pro Jahr', text: 'Vier Ausgaben, nach Hause geliefert.', url: ABO_SHOP },
  { name: 'Jahres-Abo übrige Länder', preis: 60, einheit: 'pro Jahr', text: 'Vier Ausgaben, Versand ins Ausland inbegriffen.', url: ABO_SHOP },
];

/** Mitgliedschaft bei einer Herausgeber-Organisation: SCHIFFIG ist im Jahresbeitrag inbegriffen. */
export const MITGLIEDSCHAFTEN = [
  { name: 'VSD-ASV', preis: 90 },
  { name: 'IG Schiffs-Agentur', preis: 90 },
  { name: 'Union Swiss Nautic (Schiffsführer B)', preis: 100 },
];

export const ABO_ADRESSE = {
  zeilen: ['SCHIFFIG, Weber Verlag AG', 'Gwattstrasse 144', '3645 Thun'],
  email: 'schiffig@weberverlag.ch',
};

/** Mediadaten gemäss Insertions-Preisliste, Stand 11/2026. Preise in CHF. */
export const MEDIADATEN = {
  auflage: '1000 Ex.',
  erscheinungsweise: '4 × jährlich',
  format: '210 × 280 mm',
  termine: '1. April · 1. Juni · 1. September · 1. Dezember',
  formate: [
    { format: '1/1 Seite hoch', masse: '190 × 257 mm', p1: 700, p2: 1200, p4: 2000, online: 'Startseite, Blog, Ausgaben und Newsletter' },
    { format: '1/2 Seite quer', masse: '190 × 125 mm', p1: 380, p2: 620, p4: 1200, online: 'Startseite und Blog' },
    { format: '1/3 Seite quer', masse: '190 × 84 mm', p1: 260, p2: 440, p4: 800, online: 'Blog und Ausgaben' },
    { format: '1/4 Seite hoch', masse: '93 × 125 mm', p1: 200, p2: 360, p4: 640, online: 'Blog und Ausgaben' },
  ],
  hinweise: [
    'Hintere Umschlagseite: Zuschlag 20 %.',
    'Mitglieder der Herausgeber-Organisationen erhalten 20 % Rabatt.',
    'SCHIFFIG ist nicht MWST-pflichtig, die Preise sind Endpreise.',
    'Pakete: 2 Ausgaben frei verteilbar über ein Jahr, 4 Ausgaben frei verteilbar über zwei Jahre.',
    'Umschlag 135 g/m², Innenteil 100 g/m², ca. 44 Seiten. Realisation: Weber Verlag AG, Gwatt/Thun.',
  ],
  /** Online-Plätze: siehe Anzeigen im CMS (startseite, artikel, ausgabe) */
  plaetze: [
    { name: 'Startseite', text: 'In der Reihe «Partner von SCHIFFIG», bis zu drei Anzeigen, die Reihenfolge wechselt täglich.' },
    { name: 'Blog', text: 'Am Ende der Blogartikel – dort, wo gelesen wird.' },
    { name: 'Ausgaben', text: 'Auf der Seite der aktuellen Ausgabe und im Archiv.' },
  ],
  zusatz: [
    { name: 'Hinweis im Newsletter', text: 'Für 1/2 bis 1/4 Seite, mit Bild und Link. Bei der ganzen Seite inbegriffen.', preis: 150 },
    { name: 'Partner-Beitrag im Blog', text: 'Blogbeitrag auf schiffig.ch über Ihr Schiff, Ihre Werft oder Ihr Angebot, als Partnerinhalt gekennzeichnet. Bleibt wie alle Blogbeiträge online.', preis: 450 },
  ],
  dossier: '/werbedossier-2027.pdf',
  kontakt: 'redaktion@schiffig.ch',
};
