# SCHIFFIG – Webseite

Webseite für **SCHIFFIG – Das Schweizer Schiffsmagazin** (schiffig.ch).
Gebaut mit [Astro](https://astro.build) als statische Seite, Inhalte als Markdown-Dateien,
Redaktionsoberfläche mit [Decap CMS](https://decapcms.org), Suche mit [Pagefind](https://pagefind.app).

## Schnellstart

```bash
npm install
npm run dev       # Entwicklung auf http://localhost:4321
npm run build     # fertige Seite in dist/ (inkl. Suchindex)
npm run preview   # gebaute Seite lokal ansehen
```

## Seiten

| Pfad | Seite |
|---|---|
| `/` | Startseite: Lead-Story, drei Blog-Artikel, Debatte, Band zur aktuellen Ausgabe |
| `/ausgabe` | Aktuelle Ausgabe: Cover, Editorial, Inhaltsverzeichnis |
| `/archiv`, `/archiv/9` | Alle Ausgaben, Einzelausgabe mit Teasern |
| `/blog`, `/blog/…` | Blog mit Rubrikfilter (News, Portrait, Kommentar, Reportage) |
| `/debatte`, `/debatte/…` | Moderierte Debatte |
| `/redaktion`, `/herausgeber` | Team und Trägerorganisationen |
| `/abonnieren`, `/werben`, `/kontakt` | Service, Kontakt mit Impressum |
| `/suche`, `/datenschutz`, `/rss.xml`, `/sitemap-index.xml` | |

## Wo was steht

```
src/content/ausgaben/   eine Datei pro Ausgabe (Cover, Editorial, Inhaltsverzeichnis)
src/content/blog/       eine Datei pro Blog-Artikel
src/content/debatte/    eine Datei pro Debatten-Frage (inkl. freigegebener Beiträge)
src/data/               Redaktion und Herausgeber (JSON)
src/site.ts             Navigation, Abo-Preise und Links, Mediadaten
src/assets/uploads/     Bilder (vom CMS hochgeladen, werden automatisch optimiert)
src/styles/global.css   Farben, Schriften, Grundlayout
public/admin/           Redaktionsoberfläche (Decap CMS)
```

---

## Anleitung für die Redaktion

Die Redaktion arbeitet unter **schiffig.ch/admin** und meldet sich mit GitHub an.
Jede Änderung durchläuft: **Entwurf → Zur Prüfung → Bereit → Publizieren**.
Nach dem Publizieren ist die Seite nach ca. 1 Minute online.

### Neue Ausgabe aufnehmen
1. *Ausgaben* → *Neue Ausgabe*
2. Nummer, Titelthema, Erscheinungsdatum, Saison (z.B. «Frühling 2027») eintragen
3. Cover hochladen und kurz beschreiben (für Screenreader)
4. Editorial-Zitat eintragen
5. Inhaltsverzeichnis: pro Artikel Seite, Rubrik, Titel, Autor. Für Artikel, die im Archiv
   angeteasert werden sollen, zusätzlich einen Teaser
6. Bestell-Link zu Weber Verlag einfügen
7. Speichern → *Zur Prüfung* → Chefredaktion publiziert

Die neueste Ausgabe (höchste Nummer) erscheint automatisch als «Aktuelle Ausgabe» und im Band auf der Startseite.

### Blog-Artikel schreiben
*Blog* → *Neuer Artikel*. Rubrik wählen, Teaser in zwei Sätzen, Bild mit Beschreibung und Legende.
**Lead-Story** ankreuzen, wenn der Artikel gross auf der Startseite stehen soll (sonst gilt der neueste).

### Debatte führen
- **Frage öffnen:** *Debatte* → *Neue Frage*, Status «offen»
- **Frage schliessen:** Status auf «geschlossen» setzen. Die Debatte bleibt lesbar
- **Beiträge freigeben:** siehe «Offene Punkte», bis dahin trägt die Redaktion freigegebene
  Beiträge unter *Freigegebene Beiträge* ein

### Rollen
| Rolle | Rechte im GitHub-Repository |
|---|---|
| Admin (Chefredaktor) | Admin |
| Redaktor (publizieren) | Write |
| Autor (schreiben mit Review) | Entwürfe; publiziert wird durch Redaktor/Admin. Mit Branch-Schutz auf `main` erzwingbar |

---

## Technik

### Hosting (Netlify oder Cloudflare Pages)
- Build: `npm run build`, Ausgabe: `dist`, Node 22 (`netlify.toml` liegt bei)
- CMS-Anmeldung: Decap braucht einen OAuth-Zugang zu GitHub. Auf Netlify:
  *Site settings → Access control → OAuth → GitHub*. Auf Cloudflare: kleiner OAuth-Worker,
  dann `base_url` in `public/admin/config.yml` setzen.
- Repository-Name in `public/admin/config.yml` (`repo:`) prüfen

### Umgebungsvariablen (siehe `.env.example`)
- `PUBLIC_NEWSLETTER_ACTION` – Formular-URL von Brevo/Mailchimp. Leer = Formular inaktiv
- `PUBLIC_DEBATTE_API` – Backend für Debatten-Beiträge. Leer = Debatte nur lesbar

### Datenschutz
Keine externen Schriften (Source Serif 4 und Inter werden selbst ausgeliefert), kein Tracking,
keine Cookies. Darum kein Cookie-Banner nötig. Einzige externe Ressource: Decap CMS unter `/admin`.

### Mehrsprachigkeit
Deutsch ist Standard. FR und EN sind in `astro.config.mjs` vorbereitet (`/fr`, `/en`), Seiten folgen.

### Qualität (Lighthouse, lokal gemessen)
Performance 91–95 · Accessibility 100 · Best Practices 100 · SEO 100 (mit gzip, wie beim Hosting)

---

## Offene Punkte

**Inhalte, die noch fehlen** (im Code als `[…]` markiert):
- Echte Fotos, Cover, Portraits
- Bios der Redaktion, offizielle Bezeichnungen, Texte und Links der Herausgeber
- Mediadaten (Auflage, Abo-Quote, Masse, Preise), Kontakt Werbung
- Konkrete Bestell-URLs bei Weber Verlag (`src/site.ts`, pro Ausgabe `bestellUrl`)
- E-Mail-Adressen (`redaktion@…`, `werbung@…` sind Annahmen, bitte bestätigen)
- Datenschutzerklärung juristisch prüfen
- Alle Ausgaben, Blog-Artikel und Debatten sind **Beispielinhalte**

**Debatte – Backend für Login und Moderation:**
Die Oberfläche steht (Formular mit Abo-Nummer + Mail, mind. 50 Zeichen, Honeypot, Regeln).
Isso/Commento bieten keinen Login per Abo-Nummer. Vorschlag: eine kleine Serverless-Funktion
(Netlify/Cloudflare), die die Abo-Nummer prüft (Liste von Weber Verlag) und Beiträge als
Entwurf ins Repository schreibt. Die Redaktion gibt sie dann im CMS frei.
Danach `PUBLIC_DEBATTE_API` setzen.

**Phase 2** (laut Briefing): Mitglieder-Login, PDF-Download der Ausgaben.
