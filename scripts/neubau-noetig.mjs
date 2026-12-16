// Prüft, ob die Webseite heute neu gebaut werden muss, weil sich etwas nur durch das Datum ändert:
// – eine Anzeige beginnt heute (von = heute) oder ist gestern ausgelaufen (bis = gestern)
// – eine Ausgabe wird heute frei (erschienen + 2 Jahre = heute, siehe SPERRFRIST_JAHRE in src/lib.ts)
// Ausgabe: «ja» oder «nein» plus Begründung. Jeder Netlify-Build kostet Credits, darum nur bei Bedarf.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const SPERRFRIST_JAHRE = 2;
const tag = (d) => d.toISOString().slice(0, 10);
const heute = process.argv[2] ?? tag(new Date());
const gestern = tag(new Date(Date.parse(heute) - 86400000));

function feld(datei, name) {
  const m = readFileSync(datei, 'utf8').match(new RegExp(`^${name}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, 'm'));
  return m?.[1];
}
function dateien(ordner) {
  return existsSync(ordner) ? readdirSync(ordner).filter((f) => f.endsWith('.md')).map((f) => join(ordner, f)) : [];
}

const gruende = [];
for (const f of dateien('src/content/anzeigen')) {
  if (feld(f, 'von') === heute) gruende.push(`Anzeige startet: ${f}`);
  if (feld(f, 'bis') === gestern) gruende.push(`Anzeige ausgelaufen: ${f}`);
}
for (const f of dateien('src/content/ausgaben')) {
  const e = feld(f, 'erschienen');
  if (e && `${Number(e.slice(0, 4)) + SPERRFRIST_JAHRE}${e.slice(4)}` === heute) gruende.push(`Ausgabe wird frei: ${f}`);
}
console.log(gruende.length ? `ja\n${gruende.join('\n')}` : `nein (${heute})`);
