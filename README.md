# fittinglab — Ideenschmiede für Hörakustik

Schlanke, statisch vorgerenderte Venture- & Projekt-Landingpage für **fittinglab** (Christoph Schulte) im reduzierten hellen Studio-Design.

👉 **Ausführlicher Projekt-Kontext, Design-Regeln & Pflege-Anleitung:**  
Siehe **[PROJEKT_DOKUMENTATION.md](./PROJEKT_DOKUMENTATION.md)** (ideal als Kontext-Einstieg für spätere Weiterentwicklungen).

## Schnellstart

```bash
npm run dev
```

Öffne anschließend `http://localhost:3000` im Browser.

## Wichtigste Dateien

- `PROJEKT_DOKUMENTATION.md` — Gesamter Architektur-, Design- und Aufgaben-Kontext
- `src/data/projects.ts` — Zentrale Inhalte, Unterseiten-Daten & externe Links aller Projekte
- `src/components/HomeShowcase.tsx` — Aufbau der Startseite
- `src/components/InteractivePreviews.tsx` — Interaktive Live-Vorschauen der Projekte
- `src/app/projekte/[slug]/page.tsx` — Eigenständige Projekt-Unterseiten
