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
/** Die drei Online-Plätze. Die Schlüssel entsprechen den Plätzen im CMS (Collection «anzeigen»). */
export const ONLINE_PLAETZE = {
  startseite: { name: 'Startseite', text: 'Reihe «Partner von SCHIFFIG», bis zu drei Anzeigen, die Reihenfolge wechselt täglich.' },
  artikel: { name: 'Blog', text: 'Eine Anzeige am Ende der Blogartikel.' },
  ausgabe: { name: 'Ausgaben', text: 'Eine Anzeige auf der Seite der aktuellen Ausgabe und im Archiv.' },
} as const;
export type OnlinePlatz = keyof typeof ONLINE_PLAETZE;

export const MEDIADATEN = {
  auflage: '1000 Ex.',
  erscheinungsweise: '4 × jährlich',
  format: '210 × 280 mm',
  termine: '1. April · 1. Juni · 1. September · 1. Dezember',
  /** Werbedossier zum Herunterladen (liegt in public/). */
  dossier: { pfad: '/werbedossier-2027.pdf', titel: 'Werbedossier 2027', seiten: 4 },
  /**
   * Formate und Preise (CHF). «online» = Plätze auf schiffig.ch, die bei diesem Format
   * ohne Aufpreis dazugehören; «newsletter» = Hinweis im Newsletter inbegriffen.
   */
  formate: [
    { format: '1/1 Seite hoch', kurz: '1/1', masse: '190 × 257 mm', p1: 700, p2: 1200, p4: 2000, online: ['startseite', 'artikel', 'ausgabe'], newsletter: true },
    { format: '1/2 Seite quer', kurz: '1/2', masse: '190 × 125 mm', p1: 380, p2: 620, p4: 1200, online: ['startseite', 'artikel'], newsletter: false },
    { format: '1/3 Seite quer', kurz: '1/3', masse: '190 × 84 mm', p1: 260, p2: 440, p4: 800, online: ['artikel', 'ausgabe'], newsletter: false },
    { format: '1/4 Seite hoch', kurz: '1/4', masse: '93 × 125 mm', p1: 200, p2: 360, p4: 640, online: ['artikel', 'ausgabe'], newsletter: false },
  ] satisfies { format: string; kurz: string; masse: string; p1: number; p2: number; p4: number; online: OnlinePlatz[]; newsletter: boolean }[],
  online: {
    grundsatz: 'Jedes Inserat erscheint im Heft und online auf schiffig.ch – ohne Aufpreis.',
    stil: 'Die Online-Anzeige ist im Stil des Magazins gehalten: Bild, Firma, eine Zeile, ein kurzer Text und der Link. Sie ist als «Anzeige» gekennzeichnet.',
    laufzeit: 'Sie läuft so lange wie die Ausgabe, in der Ihr Inserat erscheint – rund drei Monate.',
    datenschutz: 'Ohne Werbenetzwerke und ohne Tracking. Der Link trägt nur den Zusatz utm_source=schiffig.ch, damit Sie in Ihrer eigenen Statistik sehen, wer von SCHIFFIG kommt.',
    anlieferung: [
      'Ein Bild im Querformat, mindestens 1200 × 800 Pixel, ohne Text im Bild',
      'Eine kurze Zeile, z. B. «Revisionen für Dampfschiffe seit 1890»',
      'Optional ein kurzer Text (höchstens 220 Zeichen)',
      'Der Link zu Ihrer Webseite',
    ],
  },
  zusatz: [
    { titel: 'Hinweis im Newsletter', text: 'Für 1/2 bis 1/4 Seite, mit Bild und Link. Bei der ganzen Seite inbegriffen.', preis: 150 },
    { titel: 'Partner-Beitrag im Blog', text: 'Gekennzeichneter Beitrag über Ihr Schiff, Ihre Werft oder Ihr Angebot. Bleibt dauerhaft online.', preis: 450 },
  ],
  hinweise: [
    'Hintere Umschlagseite: Zuschlag 20 %.',
    'Mitglieder der Herausgeber-Organisationen erhalten 20 % Rabatt.',
    'Pakete mit 2 oder 4 Ausgaben sind frei über das Kalenderjahr verteilbar.',
    'SCHIFFIG ist nicht MWST-pflichtig, die Preise sind Endpreise.',
    'Provision für Agenturen und Vermittelnde, Beilagen und Mediadaten: auf Anfrage.',
    'Umschlag 135 g/m², Innenteil 100 g/m², ca. 44 Seiten. Realisation: Weber Verlag AG, Gwatt/Thun.',
  ],
  kontakt: 'redaktion@schiffig.ch',
};
