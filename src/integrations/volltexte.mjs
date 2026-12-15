// Kopiert PDFs ganzer Ausgaben aus volltexte/ in die fertige Webseite –
// aber nur für Ausgaben, deren Sperrfrist (2 Jahre ab Erscheinen) abgelaufen ist.
import { readdir, readFile, copyFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const SPERRFRIST_JAHRE = 2; // gleich wie in src/lib.ts

export default function volltexte() {
  return {
    name: 'schiffig-volltexte',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = process.cwd();
        const ordner = path.join(root, 'src/content/ausgaben');
        const ziel = path.join(fileURLToPath(dir), 'volltexte');
        const heute = new Date();
        for (const datei of await readdir(ordner)) {
          if (!datei.endsWith('.md')) continue;
          const text = await readFile(path.join(ordner, datei), 'utf8');
          const pdf = text.match(/^volltext:\s*"?([^"\n]+)"?\s*$/m)?.[1];
          const erschienen = text.match(/^erschienen:\s*"?([\d-]+)/m)?.[1];
          if (!pdf || !erschienen) continue;
          const frei = new Date(erschienen);
          frei.setFullYear(frei.getFullYear() + SPERRFRIST_JAHRE);
          const name = path.basename(pdf);
          if (frei > heute) {
            logger.info(`${name}: gesperrt bis ${frei.toISOString().slice(0, 10)}`);
            continue;
          }
          const quelle = path.join(root, 'volltexte', name);
          if (!existsSync(quelle)) {
            logger.warn(`${name}: im Ordner volltexte/ nicht gefunden`);
            continue;
          }
          await mkdir(ziel, { recursive: true });
          await copyFile(quelle, path.join(ziel, name));
          logger.info(`${name}: veröffentlicht`);
        }
      },
    },
  };
}
