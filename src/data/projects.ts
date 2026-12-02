/**
 * Zentrale Projekt-Konfiguration der fittinglab Ideenschmiede.
 * Hier können Titel, Texte, Status-Badges und externe App-Domains jederzeit angepasst werden.
 */

export type ProjectCategory = "software" | "konzept";

export type PreviewWidgetType =
  | "akuscope"
  | "soundgrid"
  | "abo-calculator"
  | "marketing-funnel";

export interface LabProject {
  index: string;
  slug: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: string;
  statusTone: "emerald" | "cyan" | "amber";
  title: string;
  subtitle: string;
  shortPitch: string;
  heroHeadline: string;
  heroSerifAccent: string;
  longDescription: string;
  problemTitle: string;
  problemText: string;
  solutionTitle: string;
  solutionText: string;
  tags: string[];
  accentFrom: string;
  accentTo: string;
  widget: PreviewWidgetType;
  externalUrl?: string;
  externalLabel: string;
  highlights: {
    metric: string;
    label: string;
    detail: string;
  }[];
  features: {
    title: string;
    description: string;
  }[];
  workflow: {
    step: string;
    title: string;
    description: string;
  }[];
}

export const LAB_PROJECTS: LabProject[] = [
  {
    index: "01",
    slug: "akuscope",
    category: "software",
    categoryLabel: "Echtzeit-Cockpit & BI auf AkuWin ERP · Version 2.0",
    status: "Version 2.0 · Live",
    statusTone: "emerald",
    title: "akuscope",
    subtitle: "Dein AkuWin kann abrechnen. Mit akuscope steuerst du deinen Betrieb.",
    shortPitch:
      "Das ruhige Echtzeit-Cockpit direkt auf deinem AkuWin: Du steuerst Ausproben, Umsätze, Verträge, Lager und Teamfeedback an einem Ort – im Design deines eigenen Fachgeschäfts und ganz ohne Systemwechsel.",
    heroHeadline: "Dein AkuWin kann abrechnen. Mit akuscope steuerst du",
    heroSerifAccent: "deinen Betrieb.",
    longDescription:
      "Entwickelt in der Kabine von hoerakustik mit Durchblick (Neustadt, Eutin und Plön): akuscope legt sich als ruhiges, schweizerisch-aufgeräumtes System über bestehende AkuWin-Installationen – physisch isoliert in Cloudflare-D1-Datenbanken und im eigenen Praxis-Branding.",
    problemTitle: "Warum Excel und Zettel neben AkuWin nicht mehr reichen",
    problemText:
      "Eingeschlafene Ausproben ohne nächsten Termin, fehlender Blick auf den echten Netto-Deckungsbeitrag nach EK & Fixkosten, unbemerkte Vertragslaufzeiten und Zettelwirtschaft zwischen Filialen kosten jeden Tag Umsatz und Ruhe.",
    solutionTitle: "Behalte dein AkuWin – veredle den Alltag",
    solutionText:
      "Kein Eingriff in deine AkuWin-Daten, keine Umschulung: akuscope liest sicher über die offizielle Schnittstelle aus und macht aus ERP-Bestandsdaten ein modernes Echtzeit-Cockpit im Design deiner eigenen Marke.",
    tags: [
      "AkuWin ERP Overlay",
      "Anpassungs-Radar & PTA4",
      "Netto-Deckungsbeitrag",
      "DIN-5008 + SEPA Studio",
      "seven.io SMS-Feedback",
      "Otoplastik-Status (Bald verfügbar)",
      "White-Label Co-Branding",
    ],
    accentFrom: "#008BDA",
    accentTo: "#0EB16A",
    widget: "akuscope",
    externalUrl: "https://akuscope.de",
    externalLabel: "akuscope.de öffnen",
    highlights: [
      {
        metric: "Zero-Disruption",
        label: "Kein Eingriff in AkuWin",
        detail:
          "Dein Team rechnet Kasse und Verordnungen exakt wie gewohnt ab – akuscope liest nur sicher im Hintergrund mit.",
      },
      {
        metric: "Isolierte D1",
        label: "Eigene DB pro Betrieb",
        detail:
          "Jeder Akustikbetrieb erhält eine physisch isolierte Cloudflare-D1-Datenbank plus feines Rechtesystem.",
      },
      {
        metric: "3 Filialen",
        label: "Aus der Kabine gebaut",
        detail:
          "Entwickelt und jeden Tag erprobt im Alltag von hoerakustik mit Durchblick in Neustadt, Eutin und Plön.",
      },
    ],
    features: [
      {
        title: "Anpassungs-Radar, Forecast-Rechner & 360°-Kundenakte",
        description:
          "Laufende Ausproben (Basis bis Pro +, GKV vs. Eigenanteil) steuern – inkl. Sprachnotizen und Tonaudiogramm (PTA4).",
      },
      {
        title: "Finanzen, Verträge (DIN 5008 + SEPA) & Netto-DB",
        description:
          "Filial-Deckungsbeiträge nach Varianten-EK und Fixkosten sowie 28-Tage-Vertragsradar mit vorausgefülltem SEPA-Mandat.",
      },
      {
        title: "seven.io SMS-Feedback & Otoplastik-3D-STL-Portal",
        description:
          "Persönliche Einmal-Links im Praxis-CI mit Rückruf->Aufgaben-Sync sowie 3D-STL-Vorschau vom Abdruck bis zum Druck.",
      },
      {
        title: "SmartOmnibar, Seriennummern-Lager & Geo-Karte",
        description:
          "Aufgaben per @Kunde #Artikel in Sekunden anlegen (mit Alters-Ampel), Leihgeräte finden und Einzugsgebiete auswerten.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Sicher verbinden",
        description:
          "Du hinterlegst deine AkuWin-Schnittstelle einmalig im AES-256-GCM-verschlüsselten Onboarding-Tresor.",
      },
      {
        step: "02",
        title: "Software einrichten",
        description:
          "Filialen, Mitarbeiterkürzel, Rollenrechte (Inhaber vs. Team) und dein Praxis-CI werden eingespielt.",
      },
      {
        step: "03",
        title: "Live steuern",
        description:
          "Die Daten der letzten Jahre synchronisieren sich im Hintergrund – ab dem ersten Tag volle Transparenz.",
      },
    ],
  },
  {
    index: "02",
    slug: "soundgrid-pro",
    category: "software",
    categoryLabel: "Flagship Software · Akustik-Simulation",
    status: "Live im Einsatz",
    statusTone: "emerald",
    title: "Soundgrid Pro",
    subtitle: "Mehrkanal-Klangwelten für den Anpassraum",
    shortPitch:
      "Verwandelt deine Anpasskabine per Klick in ein belebtes Café, ein Familienfest oder den Straßenverkehr – damit Kunden den Unterschied moderner Hörsysteme sofort emotional erleben.",
    heroHeadline: "Klangwelten, die Hörsystem-Mehrwert sofort",
    heroSerifAccent: "spürbar machen.",
    longDescription:
      "Im ruhigen Anpassraum klingt fast jedes Hörsystem gut – die Enttäuschung passiert oft erst draußen im echten Leben. Soundgrid Pro holt über kalibrierte Mehrkanal-Szenarien die akustische Realität direkt an deinen PC im Anpassraum: reproduzierbar, sekundenschnell umschaltbar und für deine Kunden unmittelbar einleuchtend.",
    problemTitle: "Das klassische Kabinen-Paradoxon",
    problemText:
      "In einer schalloptimierten Kabine lässt sich schwer demonstrieren, warum eine höhere Technikstufe im Restaurant oder bei Seitenwind den entscheidenden Unterschied macht. Reine Erklärungen bleiben abstrakt.",
    solutionTitle: "Erleben statt argumentieren",
    solutionText:
      "Mit Soundgrid Pro wechselst du live während des Gesprächs zwischen kalibrierten Alltagsszenen, steuerst Störschall-Richtungen im Raum und machst Richtmikrofone sowie KI-Störlärmunterdrückung in Sekunden hörbar.",
    tags: ["Windows 10/11 App", "Mehrkanal-Audio", "500+ Klang-Szenarien", "Sofort-Demo"],
    accentFrom: "#3a6297",
    accentTo: "#329ebf",
    widget: "soundgrid",
    externalUrl: "https://soundgrid.fittinglab.pro",
    externalLabel: "Zur Soundgrid Web-App",
    highlights: [
      {
        metric: "500+",
        label: "Klang-Szenarien",
        detail: "Vom ruhigen Wohnzimmer über Restaurant-Stimmengewirr bis zur Windböe.",
      },
      {
        metric: "< 1 Sek.",
        label: "Szenenwechsel",
        detail: "Verzögerungsfreier A/B-Vergleich direkt während der Feinanpassung.",
      },
      {
        metric: "360°",
        label: "Raumklang-Routing",
        detail: "Flexible Mehrkanal-Ansteuerung für bestehende und neue Kabinen-Setups.",
      },
    ],
    features: [
      {
        title: "Kalibrierte Alltagsumgebungen",
        description:
          "Praxisnahe Pegel- und Frequenzprofile, abgestimmt auf reale Hörsituationen statt künstlicher Testtöne.",
      },
      {
        title: "Intuitives Touch- & Desktop-Deck",
        description:
          "Kein Verschachtelungs-Menü: Große Szenen-Kacheln, Live-Pegelanzeige und Favoriten-Sets für dein ganzes Team.",
      },
      {
        title: "Richtungs- & Störschall-Regie",
        description:
          "Platziere Nutzsprache von vorn und Störgeräusche gezielt von der Seite oder von hinten – ideal für Richtmikrofon-Demos.",
      },
      {
        title: "Kontinuierliche Szenen-Updates",
        description:
          "Neue Klangwelten und Workflow-Verbesserungen aus unserem eigenen Ladenalltag fließen laufend per Update ein.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Hörwunsch erfassen",
        description:
          "Wähle gemeinsam mit deinem Kunden genau die 2–3 Alltagssituationen aus, in denen er sich aktuell am meisten anstrengen muss.",
      },
      {
        step: "02",
        title: "Live-Klangfeld aktivieren",
        description:
          "Starte das passende 360°-Szenario in Soundgrid Pro und führe im direkten Vergleich verschiedene Hörsystem-Stufen vor.",
      },
      {
        step: "03",
        title: "Sichere Entscheidung & Feinschliff",
        description:
          "Dein Kunde hört den Mehrwert selbst, entscheidet sich souverän und geht mit realistisch eingestellten Systemen in die Ausprobe.",
      },
    ],
  },
  {
    index: "03",
    slug: "hoeren-im-abo",
    category: "konzept",
    categoryLabel: "Praxis-Konzept · Geschäftsmodell",
    status: "Praxiserprobt",
    statusTone: "emerald",
    title: "Hören im Abo",
    subtitle: "Monatliche Planbarkeit & lebenslange Kundenbindung",
    shortPitch:
      "Unser schlüsselfertiges Abo-System für inhabergeführte Akustiker: Senkt die Einstiegshürde für hochwertige Hörsysteme und baut dir ein wachsendes Fundament wiederkehrender Monatsumsätze auf.",
    heroHeadline: "Mach aus Einmal-Umsätzen planbare",
    heroSerifAccent: "Stammkunden-Beziehungen.",
    longDescription:
      "Große Ketten und Branchenfremde nutzen Abo-Modelle längst – doch für inhabergeführte Fachgeschäfte fehlte bisher ein rechtssicheres, kaufmännisch durchgerechnetes Konzept ohne Konzern-Abhängigkeit. ‚Hören im Abo‘ stammt direkt aus unserer eigenen Betriebspraxis und verbindet niedrige monatliche Raten für deine Kunden mit gesunder Liquidität für dein Geschäft.",
    problemTitle: "Hohe Einmalpreise bremsen Top-Versorgungen",
    problemText:
      "Viele Kunden wünschen sich bestes Verstehen in Gesellschaft, schrecken aber vor mehreren Tausend Euro Sofortzuzahlung zurück – und greifen dann schweren Herzens zur Kompromisslösung.",
    solutionTitle: "Bequeme Monatsrate, volle Handwerkshoheit",
    solutionText:
      "Ein transparentes Rundum-Sorglos-Abo inkl. Service, Filter & Nachjustierung – kalkuliert vom Betriebswirt (HwO), inklusive Verträgen, Preislogik und Gesprächsleitfaden für dein Team.",
    tags: ["Wiederkehrender Umsatz", "Kalkulations-Modell", "Team-Schulung", "1:1 Einführung"],
    accentFrom: "#3a6297",
    accentTo: "#329ebf",
    widget: "abo-calculator",
    externalLabel: "Konzept-Gespräch anfragen",
    highlights: [
      {
        metric: "Planbar",
        label: "Monatlicher Cashflow",
        detail: "Wachsender Grundumsatz am Monatsanfang – unabhängig von saisonalen Schwankungen.",
      },
      {
        metric: "Höherwertig",
        label: "Technikstufen-Mix",
        detail: "Ein kleiner Monatsbetrag macht den Sprung auf die Wunsch-Technikstufe spürbar leichter.",
      },
      {
        metric: "6+ Jahre",
        label: "Echte Bindung",
        detail: "Regelmäßige Service-Touchpoints halten Kunden dauerhaft in deinem Fachgeschäft.",
      },
    ],
    features: [
      {
        title: "Kaufmännisch sauber durchkalkuliert",
        description:
          "Liquiditätsverlauf, Wareneinsatz, Krankenkassen-Anteil und Ausfallsicherheit komplett für inhabergeführte Betriebe berechnet.",
      },
      {
        title: "Fertige Kommunikations- & POS-Vorlagen",
        description:
          "Klare Übersichtskarten für das Beratungsgespräch, damit das Abo in 60 Sekunden ohne Kleingedrucktes verstanden wird.",
      },
      {
        title: "1:1 Anpassung auf dein Fachgeschäft",
        description:
          "Kein starres Franchise-Korsett: Deine Marke, deine Preisstruktur, deine Kunden – wir liefern das erprobte Rückgrat.",
      },
      {
        title: "Team-Training aus der Praxis",
        description:
          "Wir zeigen deinen Akustikern genau, wann und wie sie das Abo entspannt als attraktive Option ins Gespräch bringen.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Potenzial- & Liquiditäts-Check",
        description:
          "Wir rechnen gemeinsam durch, wie sich das Abo-Modell auf deinen bestehenden Produktmix und Cashflow auswirkt.",
      },
      {
        step: "02",
        title: "Maßanzug für deine Marke",
        description:
          "Anpassung aller Pakete, Unterlagen und Abläufe exakt auf dein Erscheinungsbild und deine Warenwirtschaft.",
      },
      {
        step: "03",
        title: "Team-Kickoff & Live-Start",
        description:
          "Kompaktes Praxis-Training mit deinem Team – ab dem nächsten Tag sitzt jeder Handgriff in der Kabine.",
      },
    ],
  },
  {
    index: "04",
    slug: "performance-marketing",
    category: "konzept",
    categoryLabel: "Wachstumssystem · Regionale Neukunden",
    status: "Exklusiver Gebietsschutz",
    statusTone: "amber",
    title: "Performance Marketing",
    subtitle: "Messbare Kabinen-Termine statt leerer Agentur-Klicks",
    shortPitch:
      "Wir schalten nur Kampagnen, die sich zuvor in unseren eigenen 3 Hörakustik-Fachgeschäften mit echtem eigenem Budget bewiesen haben – exklusiv für jeweils einen Partner pro Einzugsgebiet.",
    heroHeadline: "Neukunden-Kampagnen aus echten",
    heroSerifAccent: "eigenen Fachgeschäften.",
    longDescription:
      "Die meisten Marketing-Agenturen verkaufen dir bunte Reichweiten-Reports, wissen aber nicht, wie sich ein Ersttermin in der Hörkabine anfühlt oder wie man Probeträger vom reinen Klick-Touristen unterscheidet. Bei fittinglab bekommst du exakt die Kampagnen-Mechaniken, mit denen wir seit 2020 unseren eigenen Betrieb auf 3 Standorte und 12 Mitarbeitende aufgebaut haben.",
    problemTitle: "Schluss mit verbranntem Werbebudget",
    problemText:
      "Standard-Agenturen liefern unqualifizierte Kontakte, die nie zum Termin erscheinen, oder kopieren dieselbe Schablone an drei Akustiker in derselben Stadt.",
    solutionTitle: "Praxiserprobte Funnels + strikter Gebietsschutz",
    solutionText:
      "Fein vorqualifizierte Anfragen von Menschen mit echtem Hörbedarf aus deinem Umkreis – kombiniert mit einem klaren Telefon-Leitfaden für die Terminvereinbarung im Laden.",
    tags: ["Gebietsschutz", "Vorqualifizierte Leads", "In 3 Läden getestet", "Kein Agentur-Blabla"],
    accentFrom: "#329ebf",
    accentTo: "#3a6297",
    widget: "marketing-funnel",
    externalLabel: "Gebiet unverbindlich prüfen",
    highlights: [
      {
        metric: "1 : 1",
        label: "Gebietsschutz",
        detail: "Wir arbeiten pro Einzugsgebiet konsequent nur mit einem einzigen ausgewählten Partnerbetrieb.",
      },
      {
        metric: "Eigenes Geld",
        label: "Zuerst bei uns getestet",
        detail: "Jedes Motiv und jeder Funnel läuft erst in unseren eigenen Betrieben, bevor Partner ihn nutzen.",
      },
      {
        metric: "Kabine",
        label: "Fokus auf echte Termine",
        detail: "Optimiert auf wahrgenommene Hörtest- und Ausprobe-Termine – nicht auf Eitelkeits-Likes.",
      },
    ],
    features: [
      {
        title: "Psychologisch feine Ansprache der Zielgruppe 55+",
        description:
          "Wertschätzend, modern und ohne Stigma – genau der Ton, der Menschen heute den ersten Schritt zum Hörakustiker leicht macht.",
      },
      {
        title: "Interaktiver Vorab-Bedarfscheck",
        description:
          "Filtert reine Neugier-Klicks heraus und liefert deinem Team vor dem Rückruf bereits wertvolle Hinweise zur Hörsituation.",
      },
      {
        title: "Telefon- & Empfangs-Leitfaden inklusive",
        description:
          "Die beste Anfrage bringt nichts ohne gute Terminquote: Wir geben deinem Empfang erprobte Formulierungen an die Hand.",
      },
      {
        title: "Ehrliches Sparring unter Unternehmern",
        description:
          "Kurze Wege, klare Zahlen: Du sprichst mit Praktikern, die jeden Tag selbst hinter dem Anpass-Tisch sitzen.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Gebiets- & Potenzialanalyse",
        description:
          "Wir prüfen, ob deine Region noch frei ist und welche Kampagnen-Linie optimal zu deiner Positionierung passt.",
      },
      {
        step: "02",
        title: "Individueller Kampagnen-Aufbau",
        description:
          "Authentische Bildwelt und Texte auf dein Fachgeschäft zugeschnitten – kein austauschbares Stockfoto-Einerlei.",
      },
      {
        step: "03",
        title: "Laufende Optimierung & Terminfluss",
        description:
          "Kontinuierliche Auswertung bis in die Kabine hinein, damit aus digitalen Kontakten echte Stammkunden werden.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): LabProject | undefined {
  return LAB_PROJECTS.find((p) => p.slug === slug);
}
