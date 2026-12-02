# fittinglab — Vollständige Projekt- & Kontext-Dokumentation

> **Zweck dieser Datei:** Dieses Dokument speichert den gesamten strategischen, gestalterischen und technischen Kontext von **fittinglab**. In zukünftigen Arbeits- oder KI-Sessions reicht ein Verweis auf diese Datei, um ohne Vorwissen nahtlos weiterzuarbeiten.

---

## 1. Projekt-Vision & Positionierung

### Wer steckt hinter fittinglab?
* **Gründer:** Christoph Schulte (Hörakustikermeister, Betriebswirt (HwO), Trainer für Hörakustik & Audiologie).
* **Praxis-Hintergrund:** Seit **2007** in der Hörakustik tätig; **2020** Mitgründung eines eigenen inhabergeführten Hörakustik-Betriebs, der heute mit **12 Mitarbeitenden an 3 Standorten** wächst.
* **Markenkern:** *„Aus der Praxis, für die Praxis.“* Keine theoretische Agentur, sondern eine unabhängige **Ideenschmiede** von Akustiker-Inhaber zu Akustiker-Inhaber.

### Was ist das Ziel der Website?
* `fittinglab.pro` fungiert als **schlanke, vertrauensbildende Dachmarken-Landingpage (Venture- & Projekt-Hub)**.
* Hauptaufgabe der Seite ist es, Besucher klar abzuholen und gezielt auf **eigenständige Software-Projekte** (mindestens 2 eigene Software-Produkte) sowie ausgewählte **Praxis-Konzepte** weiterzuleiten.
* **Hybride Projekt-Verlinkung:** Jedes Projekt besitzt
  1. eine **eigene, vollwertige Vorstellungs-Unterseite** direkt unter `/projekte/[slug]` **und**
  2. (bei Software-Projekten) einen direkten **Absprung-Link (`externalUrl`)** zur jeweiligen externen Web-App oder Produkt-Domain.
* **Rein statische Architektur:** Die gesamte Website wird zu **100 % statisch vorgerendert (Next.js SSG)** – ohne Backend, ohne Datenbank und ohne Cookies. Dadurch lädt sie verzögerungsfrei und ist komplett wartungsfrei.

---

## 2. Tech-Stack & Befehle

* **Framework:** Next.js `16.1.1` (App Router, Turbopack, TypeScript `5`, React `19.2.3`)
* **Styling:** Tailwind CSS v4 (`@import "tailwindcss";` in `src/app/globals.css`)
* **Animationen & Interaktion:** `framer-motion` (`^12.25.0`), `lucide-react` (`^0.562.0`), eigenes leichtgewichtiges HTML5-Canvas (`AcousticCanvas.tsx`)
* **Hilfsfunktionen:** `clsx` + `tailwind-merge` in `src/lib/utils.ts` (`cn()`)

```bash
# Lokalen Entwicklungsserver starten (http://localhost:3000)
npm run dev

# Statischen Produktions-Build prüfen (generiert alle HTML-Seiten vorab)
npm run build

# TypeScript-Typprüfung ohne Build
npx tsc --noEmit
```

---

## 3. Offizielles Markendesign-System („Logo H & Icon H8“)

Das komplette Markenpaket liegt unter `public/fittinglab-markenpaket/` (siehe `public/fittinglab-markenpaket/LIESMICH.txt`). Alle Komponenten und Unterseiten richten sich nach diesen Vorgaben:

### Offizielle Markenfarben
| Farbe | Hex-Code | Offizielle Verwendung gemäß Markenpaket |
| :--- | :--- | :--- |
| **Navy** | `#253c59` | Primäre Schriftfarbe, Wortmarke im Logo (auf hellem Grund), Icon-Hintergrund (Start), `theme_color` |
| **Blau** | `#3a6297` | Bogen-Verlauf im Logo auf hellem Grund (Start), Icon-Hintergrund (Ende, diagonal), Sublines & Metadaten |
| **Teal** | `#329ebf` | Bogen-Verlauf (Ende – sowohl auf hellem als auch dunklem Grund), primäre interaktive Akzentfarbe |
| **Hellblau** | `#6f9bd4` | Bogen-Verlauf auf dunklem Grund (Start, damit der Bogen auf Navy sichtbar bleibt), sekundäre Diagramm-/Linienfarbe |
| **Alabaster / Weiß** | `#fbfcfd` / `#ffffff` | Helle Seiten- und Karten-Hintergründe im „Minimalist Light Studio“-Look |

### Logo H & Icon H8 (`src/components/BrandLogo.tsx`)
* **`<BrandLogo variant="light" | "dark" | "white" />` (Logo H):**
  * Optisch ausgeglichene Buchstabenabstände, Bogenstärke `5,4` (reine Vektorflächen, frei skalierbar).
  * `variant="light"` (Standard für helle Flächen): Schrift `#253c59`, Bogen-Verlauf `#3a6297` → `#329ebf`.
  * `variant="dark"` (für Navy `#253c59` und dunkle Flächen): Schrift `#ffffff`, Bogen-Verlauf `#6f9bd4` → `#329ebf`.
  * `variant="white"` (für Fotos & farbige Flächen): Einfarbig `#ffffff`.
* **`<BrandIcon />` (Icon H8):**
  * Abgerundetes Quadrat (`rx="22.5"`), diagonaler Hintergrundverlauf `#253c59` → `#3a6297` (`.bg-brand-icon-gradient`).
  * Äußerer Bogen `#6f9bd4` → `#329ebf`, innerer Bogen `#ffffff` (beide mit dem exakten Öffnungswinkel des Logo-Bogens).

### Favicons & Web-Manifest (`src/app/layout.tsx` & `public/site.webmanifest`)
* Im Wurzelverzeichnis von `public/` liegen `/favicon.ico` (16/32/48 px), `/favicon.svg`, `/apple-touch-icon.png` (180 px), `/icon-192.png`, `/icon-512.png`, `/icon-maskable-512.png` und `/site.webmanifest` (`theme_color: "#253c59"`, `background_color: "#ffffff"`).

### Typografie (`src/app/layout.tsx`)
Alle Schriften werden über `next/font/google` beim Build lokal eingebettet (DSGVO-freundlich ohne Google-Server-Requests zur Laufzeit):
1. **`Plus Jakarta Sans` (`--font-jakarta`):** Geometrische, klare Hauptschrift für Überschriften, Akzente (`.text-brand-arc-light` / `.text-brand-arc-dark`), Buttons und Fließtexte.
2. **`JetBrains Mono` (`--font-jetbrains`):** Für reduzierte Studio-Metadaten (`01`, `02`, Frequenzbereiche `250 Hz – 8 kHz`, dezente Abschnitts-Überschriften in Versalien).

### Tonalität & Minimalismus-Prinzipien
* **Weniger ist mehr:** Keine blinkenden Ticker, keine unruhigen Effekte, keine überladenen Badge-Sammlungen. Großzügige Abstände (`py-24` bis `py-28`) und feine `1px`-Trennlinien (`border-[#253c59]/10`) strukturieren den Inhalt.
* **Durchgängiges „Du“ auf allen Seiten:** Kollegial, ruhig und souverän auf Augenhöhe – sowohl bei fittinglab als auch im gesamten akuscope-Bereich.
* **Nur echte Praxis-Fakten:** Keine künstlichen Werbezahlen, sondern echte Eckdaten aus Laufbahn & Betrieb (*seit 2007 in der Hörakustik*, *seit 2016 Industrie & Beratung*, *seit 2020 eigene Fachgeschäfte mit 3 Standorten & 12 Köpfen*).

---

## 4. Ordner- & Dateistruktur

```text
d:\fittinglab\
├── PROJEKT_DOKUMENTATION.md          # Diese zentrale Kontext- & Übergabedatei
├── README.md                         # Kurz-Überblick & Schnellstart
├── package.json                      # Schlanke Frontend-Dependencies
├── next.config.ts                    # Next.js 16 Konfiguration
├── public/
│   ├── fittinglab-markenpaket/       # Komplettes Original-Markenpaket (Logo H & Icon H8 + LIESMICH.txt)
│   ├── brand/akuscope-markenpaket/   # Offizielles akuscope-Markenpaket (SVGs, Icons, Farben, Richtlinien)
│   ├── favicon.ico / favicon.svg     # Web-Favicons aus dem fittinglab-Markenpaket
│   ├── apple-touch-icon.png          # iOS Touch Icon (180 px)
│   ├── icon-192.png / icon-512.png   # PWA / Web-Manifest Icons
│   ├── icon-maskable-512.png         # Android Maskable Icon
│   ├── site.webmanifest              # Web-Manifest (theme_color #253c59)
│   ├── logo_fittinglab.svg           # Master-Logo H (heller Hintergrund)
│   ├── Unterschrift_ChristophSchulte.svg # Echte Vektor-Unterschrift von Christoph
│   ├── hero/
│   │   ├── Christoph_Schulte_Hoerakustik_2.jpg      # Optimiertes Hauptporträt im Fachgeschäft (aktiv genutzt)
│   │   ├── Christoph_Schulte_Hoerakustik.jpg        # Ursprüngliches Porträt im Fachgeschäft (Reserve)
│   │   ├── Christoph_Schulte_Hoerakustik_office.jpg # Zweites Porträt im Büro (Reserve)
│   │   └── ...
│   └── logos/                        # Hersteller-Logos (Phonak, Oticon, Signia, Widex, Starkey, Bernafon, Unitron, Audio Service)
└── src/
    ├── app/
    │   ├── globals.css               # Tailwind v4 Theme, Markenfarben, .bg-brand-icon-gradient, .text-brand-arc-*
    │   ├── layout.tsx                # Root-Layout (Schriften, Icons, Manifest, Navbar, Footer)
    │   ├── page.tsx                  # Startseite (rendert <HomeShowcase />)
    │   ├── projekte/
    │   │   └── [slug]/
    │   │       └── page.tsx          # Dynamische, statisch generierte Projekt-Landingpages (akuscope via <AkuScopeDetailView />)
    │   ├── impressum/
    │   │   └── page.tsx              # Impressum-Seite (Platzhalter vor Livegang ausfüllen!)
    │   └── datenschutz/
    │       └── page.tsx              # Datenschutzerklärung für statische Website
    ├── components/
    │   ├── akuscope/
    │   │   ├── screens/              # Pixelgenaue 1:1 UI-Screens (ScreenAnpassungen, ScreenAuswertung, ScreenKunden, ScreenLager, ScreenMitarbeiter)
    │   │   ├── AkuScopeUiParts.tsx   # Gemeinsame UI-Grammatik (AnalyticsCard, KpiTopCard, SegmentedPillGroup, FilialeBadge, DonutChartSvg)
    │   │   ├── AkuScopeLiveExplorer.tsx # Vollwertige App-Shell mit Sticky Glass Nav & allen 5+1 Live-Ansichten
    │   │   └── AkuScopeVisuals.tsx   # Hero-Mockup, SMS-Feedback-Card, DIN-5008-Studio, 3D-STL & SmartOmnibar
    │   ├── BrandLogo.tsx             # Offizielles Logo H (light/dark/white) & Icon H8 als React-SVGs
    │   ├── Navbar.tsx                # Fixierte helle Minimal-Navigation + Mobil-Menü + ScrollToTop
    │   ├── Footer.tsx                # Reduzierter 4-Spalten-Footer mit Logo H
    │   ├── HomeShowcase.tsx          # Komplette Startseiten-Struktur (Hero → Projekte inkl. AkuScopeLiveExplorer → Warum fittinglab? → Über uns → Kontakt)
    │   ├── AkuScopeDetailView.tsx    # Dedizierte 9-Sektionen Produktseite für akuscope v2.0 (Blueprint-Umsetzung inkl. Co-Branding & FAQ)
    │   ├── AcousticCanvas.tsx        # Dezentes Klangwellen-Canvas in #329ebf, #6f9bd4 und #3a6297
    │   ├── SpotlightCard.tsx         # Weiße Studio-Karte mit sanftem Maus-Lichtschimmer
    │   └── InteractivePreviews.tsx   # Interaktive Mini-UIs für die Projektkarten
    ├── data/
    │   ├── akuscope.ts               # Vollständige Blueprint-Daten & Muster-Datensätze (Screens 4.1–4.6) für akuscope v2.0
    │   └── projects.ts               # SINGLE SOURCE OF TRUTH für alle Projekte & Unterseiten!
    └── lib/
        └── utils.ts                  # cn() Tailwind-Klassen-Helper
```

---

## 5. Aufbau der Seiten & Interaktiven Module

### Startseite (`src/components/HomeShowcase.tsx`)
1. **Hero-Sektion:** Zentrierter Einstieg mit feinem Linienraster (`.bg-studio-grid`) und sanft schwingenden Klangwellen (`<AcousticCanvas />`) in den drei Bogenfarben `#329ebf`, `#6f9bd4` und `#3a6297`, H1 *„Konzepte & Software für unabhängige Hörakustik-Unternehmen.“* und Subline mit über 20 Jahren Erfahrung in Industrie und eigenen Fachgeschäften. Primärer CTA in `.bg-brand-icon-gradient` scrollt zu `#projekte`.
2. **Projekt-Übersicht (`#projekte`):**
   * Segmentierter Filter (`Alle` · `Software` · `Konzepte`).
   * **Software-Projekte (`category: "software"`):** Zweispaltige Karten – **akuscope** präsentiert sich direkt mit offiziellem SVG-Logo (`akuscope-logo.svg` mit Schutzraum), den 6 leicht verständlichen Säulen, dem Hero-Showcase und darunter dem vollen **5-Screen Live-Explorer** (`Anpassungen`, `Auswertung`, `Kunden`, `Lager`, `Mitarbeiter` + `SMS, DIN 5008 & 3D`); **Soundgrid Pro** ergänzt die Software-Sektion darunter.
   * **Praxis-Konzepte (`category: "konzept"`):** Zweispaltiges Raster darunter mit eingebettetem Rechner bzw. Ablauf-Widget und Link zur jeweiligen Detailseite.
3. **Warum fittinglab? (4 Praxis-Prinzipien Cards):** *„100 % Echt. Kein Bullshit.“*, *„Persönlich & Maßgeschneidert“*, *„Faire Konditionen“*, *„Ausgewählte Partner“*.
4. **Über fittinglab / Christoph Schulte (`#ueber-uns`):** Links rund ausgeschnittenes Kreis-Porträt (`Christoph_Schulte_Hoerakustik_2.jpg`), rechts Werdegang aus Handwerk (`2007–2015` Meister & Betriebswirt HwO), Industrie (`seit 2016` Beratung & Training für Akustik-Unternehmen) und eigenen Fachgeschäften (`seit 2020`, 3 Standorte & 12 Köpfe) + echte Vektor-Unterschrift in dunkler Tinte.
5. **Direktkontakt (`#kontakt`):** Zweigeteilte Studio-Karte – links die offizielle diagonale Navy-Blau-Markenfläche (`.bg-brand-icon-gradient`) mit dem **Dunkel-Logo (`<BrandLogo variant="dark" />`, Bogen `#6f9bd4` → `#329ebf`)** und E-Mail-Kopierfunktion, rechts das helle Formular mit Themen-Auswahl.

---

## 6. Anleitung: Wie du Inhalte & weitere Projekte anpasst

### Produkt-Konzepte & Markenpakete
* **`akuscope` (Version 2.0):** Vollständig gepflegt über `src/data/akuscope.ts` und `LAB_PROJECTS[0]` in `src/data/projects.ts`, gerendert durch `src/components/AkuScopeDetailView.tsx` sowie `src/components/akuscope/AkuScopeLiveExplorer.tsx`. Das komplette akuscope-Markenpaket liegt unter `public/brand/akuscope-markenpaket/`.
* **Weitere Konzepte in `producs/`:** Ausführliche Produkt- und Marketingkonzepte als Markdown-Referenz.

### Ein weiteres Projekt oder Hardware-Tool ergänzen
1. Füge in `src/data/projects.ts` im Array `LAB_PROJECTS` ein neues Objekt hinzu – Next.js erzeugt beim nächsten Build automatisch die passende Unterseite `/projekte/[dein-slug]` sowie die Verlinkung im Footer und im Weiterblättern-Element.

---

## 7. Offene Punkte vor dem Livegang (Checkliste)

- [ ] **Ziel-Links prüfen:** In `src/data/projects.ts` die finalen URLs für `externalUrl` bei **akuscope** (`https://akuscope.de`) und **Soundgrid Pro** (`https://soundgrid.fittinglab.pro`) prüfen.
- [ ] **Pflichtangaben im Impressum ausfüllen:** In `src/app/impressum/page.tsx` Straße, PLZ/Ort, Telefonnummer sowie ggf. Handelsregister & USt-IdNr. ergänzen.
- [ ] **Datenschutzerklärung final prüfen:** `src/app/datenschutz/page.tsx` auf das produktive Hosting (z. B. Vercel) abstimmen.

---

## 8. Kopiervorlage für zukünftige KI-Chats

> *„Bitte lies zuerst `PROJEKT_DOKUMENTATION.md` und `src/data/projects.ts`, um Architektur, das offizielle Markenpaket (Logo H & Icon H8), das akuscope-Markenpaket (v2.0) und den aktuellen Projektstand von fittinglab zu übernehmen. Wir möchten heute Folgendes umsetzen: [...]“*
