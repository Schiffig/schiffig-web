import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

export const RUBRIKEN = ['News', 'Portrait', 'Kommentar', 'Reportage'] as const;

/** Eine Ausgabe des Magazins. Eine Datei pro Ausgabe in src/content/ausgaben/. */
const ausgaben = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ausgaben' }),
  schema: ({ image }) =>
    z
      .object({
        nummer: z.number().int().positive(), // fortlaufend seit 1/2024, nur für die Sortierung
        heft: z.number().int().min(1).max(4), // Heft im Jahrgang
        jahr: z.number().int(),
        titel: z.string(), // Hauptthema
        erschienen: z.coerce.date(),
        saison: z.string(), // z.B. «Dezember 2026»
        coverZeile: z.string().optional(), // Themenzeile auf dem Titelblatt
        cover: image().optional(), // Titelfoto (ohne Schriftzug)
        coverAlt: z.string().optional(),
        coverLegende: z.string().optional(),
        coverHell: z.boolean().default(false),
        editorial: z.object({ titel: z.string().optional(), zitat: z.string(), autor: z.string(), foto: image().optional() }),
        inhalt: z.array(
          z.object({
            seite: z.number().int().optional(),
            rubrik: z.string().optional(),
            titel: z.string(),
            autor: z.string().optional(),
            teaser: z.string().optional(),
          }),
        ),
        bestellUrl: z.string().url().optional(),
        // Ganze Ausgabe als PDF im Ordner volltexte/. Wird erst nach der
        // Sperrfrist (2 Jahre) veröffentlicht, auch wenn die Datei schon da ist.
        volltext: z.string().optional(),
        entwurf: z.boolean().default(false),
      })
      .transform((d) => ({ ...d, label: `${d.heft}/${d.jahr}`, slug: `${d.jahr}-${d.heft}` })),
});

/** Blog-Artikel. Eine Datei pro Artikel in src/content/blog/. */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      titel: z.string(),
      teaser: z.string(),
      rubrik: z.enum(RUBRIKEN),
      datum: z.coerce.date(),
      autor: z.string(),
      bild: image().optional(),
      bildAlt: z.string().optional(),
      bildLegende: z.string().optional(),
      lead: z.boolean().default(false), // als Lead-Story auf der Startseite
      entwurf: z.boolean().default(false),
    }),
});

/** Debatten-Fragen der Redaktion. */
const debatte = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/debatte' }),
  schema: z.object({
    frage: z.string(),
    einleitung: z.string(),
    eroeffnet: z.coerce.date(),
    status: z.enum(['offen', 'geschlossen']).default('offen'),
    beitraege: z
      .array(z.object({ name: z.string(), ort: z.string().optional(), datum: z.coerce.date(), text: z.string() }))
      .default([]),
  }),
});

/**
 * Anzeigen von Inserenten (meist dieselben Firmen wie im Heft).
 * Eigene Bilder und Links, keine Werbenetzwerke, kein Tracking.
 * Erscheinen nur innerhalb der Laufzeit und nur an den gewählten Plätzen.
 */
export const ANZEIGEN_PLAETZE = ['startseite', 'artikel', 'ausgabe'] as const;
const anzeigen = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/anzeigen' }),
  schema: ({ image }) =>
    z.object({
      firma: z.string(),
      titel: z.string().optional(), // kurze Zeile, z.B. «Revisionen für Dampfschiffe seit 1890»
      text: z.string().max(220).optional(),
      bild: image(),
      bildAlt: z.string().optional(),
      link: z.string().url(),
      linkText: z.string().optional(), // sonst wird die Domain angezeigt
      // Format des Inserats im Heft. Bestimmt die Online-Plätze gemäss MEDIADATEN in src/site.ts.
      format: z.enum(['1/1', '1/2', '1/3', '1/4']).optional(),
      // Nur nötig, um vom Format abzuweichen (oder wenn kein Format angegeben ist).
      plaetze: z.array(z.enum(ANZEIGEN_PLAETZE)).optional(),
      von: z.coerce.date(),
      bis: z.coerce.date(),
      // Auch im Newsletter zeigen (Zusatzleistung). Bei ganzer Seite (1/1) immer dabei.
      newsletter: z.boolean().optional(),
      aktiv: z.boolean().default(true),
    }).refine((d) => d.format || d.plaetze?.length, { message: 'Format oder mindestens einen Platz angeben' }),
});

const redaktion = defineCollection({
  loader: file('./src/data/redaktion.json', { parser: (t) => JSON.parse(t).personen }),
  schema: ({ image }) => z.object({
    name: z.string(),
    rolle: z.string(),
    bio: z.string(),
    email: z.string(),
    reihenfolge: z.number(),
    foto: image().optional(), // Porträt; ohne Foto erscheint eine Seekarten-Grafik
  }),
});

const herausgeber = defineCollection({
  loader: file('./src/data/herausgeber.json', { parser: (t) => JSON.parse(t).organisationen }),
  schema: z.object({
    kurz: z.string(),
    name: z.string(),
    text: z.string(),
    url: z.string(),
    reihenfolge: z.number(),
  }),
});

export const collections = { ausgaben, blog, debatte, redaktion, herausgeber, anzeigen };
