/** Zentrale Angaben der Webseite. Hier ändern, nicht in den Seiten. */
export const SITE = {
  name: 'SCHIFFIG',
  untertitel: 'Das Schweizer Schiffsmagazin',
  beschreibung:
    'SCHIFFIG – Das Schweizer Schiffsmagazin. Vier Ausgaben pro Jahr über Schifffahrt auf Schweizer Seen und Flüssen.',
  url: 'https://schiffig.ch',
};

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

/** Bestell-Links zu Weber Verlag. Konkrete Ziel-URLs folgen. */
export const ABOS = [
  { name: 'Einzelausgabe', preis: 15, einheit: 'pro Ausgabe', text: 'Eine Ausgabe nach Wahl, solange vorrätig.', url: 'https://www.weberverlag.ch' },
  { name: 'Jahres-Abo Schweiz', preis: 45, einheit: 'pro Jahr', text: 'Vier Ausgaben, portofrei nach Hause geliefert.', url: 'https://www.weberverlag.ch' },
  { name: 'Jahres-Abo Ausland', preis: 60, einheit: 'pro Jahr', text: 'Vier Ausgaben, Versand ins Ausland inbegriffen.', url: 'https://www.weberverlag.ch' },
];

/** Mediadaten. Werte in eckigen Klammern sind Platzhalter. */
export const MEDIADATEN = {
  auflage: '[Auflage]',
  erscheinungsweise: '4 × jährlich',
  aboQuote: '[Abo-Quote]',
  formate: [
    { format: '1/1 Seite', masse: '[B × H mm]', preis: '[CHF]' },
    { format: '1/2 Seite', masse: '[B × H mm]', preis: '[CHF]' },
    { format: '1/4 Seite', masse: '[B × H mm]', preis: '[CHF]' },
    { format: 'U2 / U3', masse: '[B × H mm]', preis: '[CHF]' },
    { format: 'U4', masse: '[B × H mm]', preis: '[CHF]' },
  ],
  kontakt: 'werbung@schiffig.ch',
};
