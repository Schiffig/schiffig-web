import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

export const RUBRIKEN = ['News', 'Portrait', 'Kommentar', 'Reportage'] as const;

/** Eine Ausgabe des Magazins. Eine Datei pro Ausgabe in src/content/ausgaben/. */
const ausgaben = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ausgaben' }),
  schema: ({ image }) =>
    z.object({
      nummer: z.number().int().positive(),
      titel: z.string(),
      erschienen: z.coerce.date(),
      saison: z.string(), // z.B. «Frühling 2026»
      cover: image().optional(),
      coverAlt: z.string().optional(),
      editorial: z.object({ zitat: z.string(), autor: z.string() }),
      inhalt: z.array(
        z.object({
          seite: z.number().int(),
          rubrik: z.string(),
          titel: z.string(),
          autor: z.string(),
          teaser: z.string().optional(),
        }),
      ),
      bestellUrl: z.string().url().optional(),
      entwurf: z.boolean().default(false),
    }),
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

const redaktion = defineCollection({
  loader: file('./src/data/redaktion.json', { parser: (t) => JSON.parse(t).personen }),
  schema: z.object({
    name: z.string(),
    rolle: z.string(),
    bio: z.string(),
    email: z.string(),
    reihenfolge: z.number(),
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

export const collections = { ausgaben, blog, debatte, redaktion, herausgeber };
