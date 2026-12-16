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
2. Laufnummer, Heft (1–4), Jahr, Titelthema, Erscheinungsdatum, Saison (z.B. «Frühling 2027») eintragen
3. Cover hochladen und kurz beschreiben (für Screenreader)
4. Editorial-Zitat eintragen
5. Inhaltsverzeichnis: pro Artikel Seite, Rubrik, Titel, Autor. Für Artikel, die im Archiv
   angeteasert werden sollen, zusätzlich einen Teaser
6. Optional: PDF der ganzen Ausgabe hochladen (siehe unten)
7. Speichern → *Zur Prüfung* → Chefredaktion publiziert

Die neueste Ausgabe (höchste Nummer) erscheint automatisch als «Aktuelle Ausgabe» und im Band auf der Startseite.

### Sperrfrist: ganze Ausgaben erst nach zwei Jahren
Damit das Heft seinen Wert behält, zeigt die Webseite von neuen Ausgaben **nur Teaser**:
Titelbild, Editorial-Zitat, Inhaltsverzeichnis und kurze Anrisse (2–3 Sätze, nie ganze Artikel).

Die **ganze Ausgabe** wird erst **zwei Jahre nach dem Erscheinungsdatum** frei. Das läuft automatisch:
- Das PDF kann jederzeit im Feld «Ganze Ausgabe (PDF)» hochgeladen werden. Es liegt im
  nicht öffentlichen Ordner `volltexte/` und wird erst nach Ablauf der Frist veröffentlicht.
- Bis dahin steht auf der Ausgabeseite «Online frei lesbar ab …» und der Abo-Button.
- Jeden Morgen prüft GitHub (`.github/workflows/neu-bauen-bei-bedarf.yml`), ob eine Ausgabe frei wird
  oder eine Anzeige beginnt oder endet, und baut die Seite nur dann neu. Jeder Netlify-Build kostet
  Credits; darum kein Neubau ohne Grund. Änderungen nur an README, `.github` oder `scripts` lösen
  ebenfalls keinen Build aus (`ignore` in `netlify.toml`).
- Die Frist steht in `src/lib.ts` (`SPERRFRIST_JAHRE`) und `src/integrations/volltexte.mjs`.

Auch Blog-Beiträge zu Heftartikeln sind gekürzte Fassungen, nicht der ganze Heftartikel.

### Anzeigen von Inserenten

Print und online sind immer zusammen: Jedes Inserat im Heft erscheint ohne Aufpreis auch auf
schiffig.ch, so lange wie die Ausgabe (rund drei Monate). Welche Plätze zu welchem Format gehören,
steht in `MEDIADATEN.formate` in `src/site.ts` (die Seite /werben liest es von dort):
1/1 Startseite, Blog, Ausgaben und Newsletter · 1/2 Startseite und Blog · 1/3 und 1/4 Blog und Ausgaben.

Das **Werbedossier** liegt als `public/werbedossier-2027.pdf` (Pfad in `MEDIADATEN.dossier`). Der
Download-Knopf auf /werben erscheint nur, wenn die Datei vorhanden ist. Für ein neues Jahr: PDF
ersetzen und Pfad/Titel in `MEDIADATEN.dossier` anpassen.

Im CMS unter **Anzeigen** → «Neue Anzeige». Pro Anzeige: Firma, eine kurze Zeile, optional ein
kurzer Text, ein Bild im Querformat (mind. 1200 × 800 Pixel, ohne Text im Bild) und der Link.
Dazu das **Format** (die Plätze ergeben sich daraus; «Plätze» nur ausfüllen, um abzuweichen)
und die **Laufzeit**. Die drei Plätze:

- **Startseite:** Reihe «Partner von SCHIFFIG» mit bis zu drei Anzeigen, Reihenfolge wechselt mit jedem Neubau.
- **Blogartikel:** eine Anzeige am Ende des Artikels.
- **Ausgaben:** eine Anzeige auf der aktuellen Ausgabe und im Archiv.

Die Anzeige erscheint am Morgen von «Sichtbar ab» und verschwindet nach «Sichtbar bis».
«Aktiv» ausschalten blendet sie sofort aus. Anzeigen sind dezent als «Anzeige» gekennzeichnet
(Werbung muss erkennbar sein). Es gibt keine Werbenetzwerke und kein Tracking: Die Links
bekommen nur einen Zusatz `utm_source=schiffig.ch`, damit die Firma in ihrer eigenen
Statistik sieht, wie viele Besucher von SCHIFFIG kommen.

### Blog-Artikel schreiben
*Blog* → *Neuer Artikel*. Rubrik wählen, Teaser in zwei Sätzen, Bild mit Beschreibung und Legende.
**Lead-Story** ankreuzen, wenn der Artikel gross auf der Startseite stehen soll (sonst gilt der neueste).

### Debatte führen
- **Frage öffnen:** *Debatte* → *Neue Frage*, Status «offen»
- **Frage schliessen:** Status auf «geschlossen» setzen. Die Debatte bleibt lesbar
- **Beiträge freigeben:** Zu jedem eingesandten Beitrag kommt eine Mail an die Redaktion mit
  Abo-Nummer und Knopf **«Beitrag freigeben»**. Abo-Nummer prüfen, Knopf klicken, auf der
  Bestätigungsseite «Jetzt veröffentlichen» – nach 1–2 Minuten ist der Beitrag online.
  Nicht freigeben = Mail ignorieren. Beiträge lassen sich im CMS unter *Freigegebene Beiträge*
  auch nachträglich bearbeiten oder löschen.
- Technik dazu: `netlify/functions/submission-created.mjs` (Mail via Brevo) und
  `netlify/functions/freigeben.mjs` (schreibt in `src/content/debatte/`). Umgebungsvariablen in
  Netlify: `BREVO_API_KEY`, `FREIGABE_SECRET`, `MAIL_AN`, `MAIL_VON`, `GITHUB_TOKEN`
  (Fine-grained Token, nur Repository schiffig-web, Recht «Contents: Read and write»)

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
- Newsletter: Formular-URL von Brevo in `src/site.ts` (`NEWSLETTER_ACTION`) eintragen.
  Leer = Formular inaktiv
- Kontaktformular und Debatte laufen über **Netlify Forms** (in Netlify unter *Forms*
  die Formularerkennung aktivieren und eine Mail-Benachrichtigung einrichten)

### Newsletter verschicken
Unter `/intern/newsletter/` (nicht verlinkt, nicht in Suche und Sitemap) steht ein fertiger Newsletter,
automatisch zusammengestellt aus der aktuellen Ausgabe mit Editorial, den drei neuesten Blogartikeln,
der offenen Debatte und – falls gebucht – einer Partner-Anzeige (Format 1/1 oder Häkchen «Auch im
Newsletter»). Betreff und HTML kopieren, in Brevo eine E-Mail-Kampagne anlegen, beim Design «Eigenen Code
einfügen», Begrüssung (automatisch geschrieben) bei Bedarf anpassen, Testmail, senden. Der Inhalt entspricht dem Stand des letzten Neubaus.

### Datenschutz
Keine externen Schriften (alle Schriften werden selbst ausgeliefert), kein Tracking,
keine Cookies. Darum kein Cookie-Banner nötig. Keine externen Ressourcen (auch das CMS unter `/admin` wird selbst ausgeliefert).

### Sicherheit
- **Sicherheits-Header** (`netlify.toml`): Content-Security-Policy (Skripte, Schriften und Verbindungen nur
  von der eigenen Seite), kein Einbetten in fremde Seiten, keine Adressweitergabe, kein Kamera-/Standortzugriff.
- **CMS:** Decap wird selbst ausgeliefert (`public/admin/decap-cms-3.20.0.js`, aus dem npm-Paket), keine
  fremde Quelle. Update: `curl -sL https://registry.npmjs.org/decap-cms/-/decap-cms-X.Y.Z.tgz | tar xzO package/dist/decap-cms.js > public/admin/decap-cms-X.Y.Z.js`,
  Dateinamen in `public/admin/index.html` anpassen, alte Datei löschen.
- **Formulare:** Honeypot-Feld, Spamfilter von Netlify, zusätzlich verwirft die Debatte Beiträge mit mehr als
  zwei Links oder Links im Namen. Alle Eingaben werden vor der Anzeige maskiert.
- **Freigabe-Links:** signiert (HMAC mit `FREIGABE_SECRET`), unveränderbar, 30 Tage gültig, nur für offene
  Debatten, Veröffentlichung erst nach Klick auf «Jetzt veröffentlichen».
- **Schlüssel** liegen nur in Netlify (Umgebungsvariablen), nie im Code. `GITHUB_TOKEN`: Fine-grained Token,
  nur für dieses Repository, nur «Contents: Read and write», mit Ablaufdatum.
- **Konten:** Zwei-Faktor-Anmeldung bei GitHub, Netlify, Brevo und Infomaniak einschalten.

### Mehrsprachigkeit
Deutsch ist Standard. FR und EN sind in `astro.config.mjs` vorbereitet (`/fr`, `/en`), Seiten folgen.

### Schriften und Logo
Alle Schriften werden selbst ausgeliefert (keine externen Schriften):
- **Fliesstext:** wie im Heft. Das Heft ist in **Forma DJR Text** gesetzt (Kaufschrift). Bis zu einer
  Web-Lizenz übernimmt **Schibsted Grotesk**, im Vergleich die ähnlichste freie Schrift (`--lauf`).
  Mit Web-Lizenz: Dateien in `public/fonts/` legen und per `@font-face` einbinden.
- **Titel, Menü, Knöpfe:** **Inter** (`--titel`, `--sans`).
- **Kursiv:** Zitate, Leads unter Seitentiteln, Teaser der Lead-Story, Editorial-Zitate und die
  Debattenfrage in **Source Serif 4 Italic** (`--kursiv`).
Der Schriftzug ist aus der Originaldatei (Layout_Logo/Schrifzug) als Vektor nachgezeichnet:
`src/assets/marke/schiffig.svg`, als Datei auch unter `/schiffig-logo.svg`.

### Qualität (Lighthouse, lokal gemessen, mit gzip)
Startseite und Archiv: Performance 88–89 · Aktuelle Ausgabe und Ausgabeseiten 94–95 ·
Accessibility, Best Practices und SEO überall 100

---

## Offene Punkte

**Inhalte, die noch fehlen** (im Code als `[…]` markiert):
Die 12 Ausgaben 1/2024–4/2026, Redaktion, Herausgeber, Abo- und Inseratepreise stammen aus der
OneDrive (Web-PDFs, Impressum, Preisliste 11/2026). Noch offen:
- Inhaltsverzeichnisse der älteren Ausgaben: aus den PDFs übernommen, Rubrik-Zuordnung bitte
  kurz prüfen; bei 1/2024 und 1/2025 sind einige Themen ohne Seitenzahl aufgeführt
- Porträtfotos von Thomas Schmid und Ellin Anderegg
- Datenschutzerklärung juristisch prüfen

**Phase 2** (laut Briefing): Mitglieder-Login, PDF-Download der Ausgaben.
