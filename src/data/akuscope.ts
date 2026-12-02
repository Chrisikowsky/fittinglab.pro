/**
 * Pixelgenaue Daten & UI-Spezifikation für akuscope (Version 2.0)
 * Abgeleitet aus den Sektionen 1 bis 5 der akuscope Build-Spezifikation.
 */

export const AKUSCOPE_BRAND = {
  logoLight: "/brand/akuscope-markenpaket/logo/akuscope-logo.svg",
  logoDark: "/brand/akuscope-markenpaket/logo/akuscope-logo-dunkel.svg",
  logoWhite: "/brand/akuscope-markenpaket/logo/akuscope-logo-weiss.svg",
  symbolColor: "/brand/akuscope-markenpaket/symbol/akuscope-symbol.svg",
  symbolCompact: "/brand/akuscope-markenpaket/symbol/akuscope-symbol-kompakt.svg",
  iconDark: "/brand/akuscope-markenpaket/icon/icon-rund.svg",
  iconLight: "/brand/akuscope-markenpaket/icon/icon-rund-hell.svg",
};

export const AKUSCOPE_SYMBOL_COLORS = [
  { name: "Violett", meaning: "Kunden", hex: "#6B55DF" },
  { name: "Blau", meaning: "Vorgänge", hex: "#008BDA" },
  { name: "Cyan", meaning: "Ertrag", hex: "#009EC0" },
  { name: "Grün", meaning: "Lager", hex: "#0EB16A" },
  { name: "Orange", meaning: "Filialen", hex: "#EB7000" },
  { name: "Rot", meaning: "Ergebnispunkt", hex: "#ED413B" },
] as const;

export const FILIALEN = [
  { name: "Nord", hex: "#0C3E5E" },
  { name: "Mitte", hex: "#A53860" },
  { name: "Süd", hex: "#E48454" },
] as const;

export type FilialFilter = "Alle" | "Nord" | "Mitte" | "Süd";

export const FILIAL_COLORS: Record<"Nord" | "Mitte" | "Süd", string> = {
  Nord: "#0C3E5E",
  Mitte: "#A53860",
  Süd: "#E48454",
};

export const MANUFACTURER_LOGOS: Record<string, string> = {
  Phonak: "/logos/phonak.png",
  Oticon: "/logos/oticon.png",
  Signia: "/logos/signia.png",
  Starkey: "/logos/starkey.png",
  Widex: "/logos/widex.png",
  Bernafon: "/logos/bernafon.png",
  Unitron: "/logos/unitron.png",
};

export const PRICE_CATEGORIES = [
  { name: "Basis", gesamt: 1370, color: "#64748b" },
  { name: "Basis +", gesamt: 2040, color: "#38bdf8" },
  { name: "Komfort Start", gesamt: 2640, color: "#3b82f6" },
  { name: "Komfort", gesamt: 3540, color: "#6366f1" },
  { name: "Komfort +", gesamt: 4440, color: "#8b5cf6" },
  { name: "Pro", gesamt: 5340, color: "#c084fc" },
  { name: "Pro +", gesamt: 6240, color: "#f43f5e" },
] as const;

export const AKUSCOPE_PAIN_POINTS = [
  {
    title: "Eingeschlafene Ausproben",
    accent: "#008BDA",
    question:
      "„Wie viele laufende Anpassungen liegen gerade seit Wochen ohne nächsten Termin beim Kunden?“",
    text: "Ohne klaren Radar rutschen Ausproben durch – und geplanter Monatsumsatz verschwindet stillschweigend.",
  },
  {
    title: "Umsatz ist nicht Gewinn",
    accent: "#009EC0",
    question:
      "„Was bleibt nach Hörgeräte-EK, Filialmiete und Marketing am Monatsende pro Standort wirklich übrig?“",
    text: "Bruttozahlen allein täuschen – erst der Netto-Deckungsbeitrag pro Filiale und Marke zeigt die Wahrheit.",
  },
  {
    title: "Verschenkte Vertragsbindung",
    accent: "#0EB16A",
    question:
      "„Wie viele Service-Verträge und Abos laufen unbemerkt aus, weil niemand rechtzeitig anschreibt?“",
    text: "Manuelle Serienbriefe bleiben im Kabinen-Trubel liegen – obwohl jeder verlängerte Vertrag planbaren Ertrag bringt.",
  },
  {
    title: "Zettelwirtschaft zwischen Filialen",
    accent: "#EB7000",
    question:
      "„Wo liegt das Leihgerät mit Seriennummer X – und wer ruft Frau Müller heute wirklich zurück?“",
    text: "Post-its am Empfang, Telefonate zwischen Standorten und verstreute Notizen kosten jeden Tag Fokus und Nerven.",
  },
] as const;

export const AKUSCOPE_ARCHITECTURE_STEPS = [
  {
    num: "1.",
    title: "AkuWin bleibt dein Fundament",
    text: "Dein Team rechnet Kassenbelege, Verordnungen und Messungen exakt so ab wie immer. In AkuWin wird nichts überschrieben.",
    accent: "#008BDA",
  },
  {
    num: "2.",
    title: "Automatischer Hintergrund-Sync",
    text: "akuscope liest Vorgänge, Kunden, Rechnungen, Lagerbestände und Termine sicher über die offizielle AkuWin-Schnittstelle aus.",
    accent: "#009EC0",
  },
  {
    num: "3.",
    title: "Dein modernes Echtzeit-Cockpit",
    text: "Sofort nutzbare Kennzahlen, Aufgaben, Verträge, 3D-Otoplastik-Status und SMS-Feedback für dich und dein Team – im Browser & mobil.",
    accent: "#0EB16A",
  },
] as const;

export interface FeaturePillarItem {
  id: string;
  title: string;
  badgeColor: string;
  summary: string;
  statusBadge?: string;
}

export const AKUSCOPE_FEATURE_PILLARS: readonly FeaturePillarItem[] = [
  {
    id: "anpassungen",
    title: "Laufende Ausproben im Blick",
    badgeColor: "#008BDA",
    summary:
      "Sofort sehen, welche Anpassung hängt, welcher Umsatz ansteht und was beim Kunden war.",
  },
  {
    id: "finanzen",
    title: "Umsatz & echter Gewinn",
    badgeColor: "#009EC0",
    summary:
      "Zahlen pro Filiale und Mitarbeiter – bis zu dem, was nach Einkauf und Kosten bleibt.",
  },
  {
    id: "vertraege",
    title: "Verträge rechtzeitig verlängern",
    badgeColor: "#0EB16A",
    summary:
      "Auslaufende Service- und Aboverträge früh erkennen und direkt als Brief fertigmachen.",
  },
  {
    id: "feedback",
    title: "Kundenfeedback per SMS",
    badgeColor: "#ED413B",
    summary:
      "Kurze Bewertung während der Ausprobe einholen – Rückrufwünsche landen direkt im Team.",
  },
  {
    id: "otoplastik",
    title: "Otoplastik & 3D-Status",
    badgeColor: "#6B55DF",
    statusBadge: "Bald verfügbar",
    summary:
      "Vom Abdruck bis zum Druck jederzeit wissen, wo der Auftrag im Labor gerade steht.",
  },
  {
    id: "alltag",
    title: "Aufgaben, Lager & Kunden",
    badgeColor: "#EB7000",
    summary:
      "Nie mehr Zettel schreiben, Leihgeräte über alle Filialen finden und Gebiete auswerten.",
  },
];

/* =========================================================
   4.1 SCREEN 1: ANPASSUNGSÜBERSICHT
========================================================= */
export interface AnpassungRow {
  id: string;
  kunde: string;
  scoreStars: string | null;
  feedbackCount: number;
  vorgangsart: "Folgeversorgung" | "Neuversorgung";
  naechsterTermin: string;
  status: "Offen" | "Abgeschlossen" | "Storniert";
  filiale: "Nord" | "Mitte" | "Süd";
  mitarbeiter: string;
  prognose: string;
  qualitaetsScore: string;
  scoreTone: "emerald" | "lime" | "amber" | "rose";
  kasse: "TK" | "Barmer" | "AOK" | "Privat";
  beginn: string;
  dauerTage: number;
  abschlussDatum: string;
  geraetRechts: string;
  geraetLinks: string;
  preiskategorie: string;
  motivation: number; // 1..4
  speechPct: number; // 40..100
  handling: number; // 0..3
  audiogramm: {
    frequencies: number[];
    rightAir: number[];
    leftAir: number[];
    rightBone: (number | null)[];
    leftBone: (number | null)[];
  };
}

export const SCREEN_ANPASSUNGEN_ROWS: AnpassungRow[] = [
  {
    id: "bergmann",
    kunde: "Sabine Bergmann",
    scoreStars: "4,5",
    feedbackCount: 1,
    vorgangsart: "Folgeversorgung",
    naechsterTermin: "09.12.2026",
    status: "Offen",
    filiale: "Nord",
    mitarbeiter: "MK",
    prognose: "Aktueller Monat",
    qualitaetsScore: "8,9",
    scoreTone: "emerald",
    kasse: "TK",
    beginn: "18.11.2026",
    dauerTage: 14,
    abschlussDatum: "-",
    geraetRechts: "Phonak Audéo I70-R",
    geraetLinks: "Phonak Audéo I70-R",
    preiskategorie: "Komfort +",
    motivation: 4,
    speechPct: 85,
    handling: 3,
    audiogramm: {
      frequencies: [125, 250, 500, 750, 1000, 1500, 2000, 3000, 4000, 6000, 8000],
      rightAir: [15, 20, 25, 30, 35, 45, 55, 60, 70, 75, 80],
      leftAir: [20, 20, 25, 35, 40, 50, 55, 65, 75, 80, 85],
      rightBone: [10, 15, 20, 25, 30, 40, 50, 55, 65, null, null],
      leftBone: [15, 15, 20, 30, 35, 45, 50, 60, 70, null, null],
    },
  },
  {
    id: "moeller",
    kunde: "Heinrich Möller",
    scoreStars: null,
    feedbackCount: 0,
    vorgangsart: "Neuversorgung",
    naechsterTermin: "12.12.2026",
    status: "Offen",
    filiale: "Mitte",
    mitarbeiter: "SL",
    prognose: "Nächster Monat",
    qualitaetsScore: "7,4",
    scoreTone: "lime",
    kasse: "Barmer",
    beginn: "08.11.2026",
    dauerTage: 24,
    abschlussDatum: "-",
    geraetRechts: "Oticon Intent 2 miniRITE",
    geraetLinks: "Oticon Intent 2 miniRITE",
    preiskategorie: "Komfort",
    motivation: 3,
    speechPct: 75,
    handling: 2,
    audiogramm: {
      frequencies: [125, 250, 500, 750, 1000, 1500, 2000, 3000, 4000, 6000, 8000],
      rightAir: [25, 30, 35, 40, 45, 55, 60, 70, 75, 80, 85],
      leftAir: [20, 25, 30, 35, 45, 50, 60, 65, 70, 75, 80],
      rightBone: [20, 25, 30, 35, 40, 50, 55, 60, 65, null, null],
      leftBone: [15, 20, 25, 30, 35, 45, 55, 60, 65, null, null],
    },
  },
  {
    id: "lindner",
    kunde: "Klara Lindner",
    scoreStars: "5,0",
    feedbackCount: 2,
    vorgangsart: "Folgeversorgung",
    naechsterTermin: "-",
    status: "Abgeschlossen",
    filiale: "Süd",
    mitarbeiter: "MK",
    prognose: "Bereits abgerechnet",
    qualitaetsScore: "9,2",
    scoreTone: "emerald",
    kasse: "Privat",
    beginn: "14.10.2026",
    dauerTage: 31,
    abschlussDatum: "14.11.2026",
    geraetRechts: "Signia Pure C&G 7IX",
    geraetLinks: "Signia Pure C&G 7IX",
    preiskategorie: "Pro",
    motivation: 4,
    speechPct: 90,
    handling: 3,
    audiogramm: {
      frequencies: [125, 250, 500, 750, 1000, 1500, 2000, 3000, 4000, 6000, 8000],
      rightAir: [10, 15, 20, 25, 30, 40, 50, 60, 65, 70, 75],
      leftAir: [10, 15, 20, 25, 35, 45, 50, 60, 65, 70, 75],
      rightBone: [10, 10, 15, 20, 25, 35, 45, 55, 60, null, null],
      leftBone: [10, 10, 15, 20, 30, 40, 45, 55, 60, null, null],
    },
  },
];

/* =========================================================
   4.2 SCREEN 2: AUSWERTUNG (FINANZEN & KATEGORIE-TRENDS)
========================================================= */
type RawRevenueMonth = {
  name: string;
  Nord: number;
  Mitte: number;
  Süd: number;
};

type RawCategoryMonth = {
  name: string;
  counts: number[];
};

function withRollingRevenueAvg(rows: RawRevenueMonth[]) {
  return rows.map((row, idx) => {
    const window = rows.slice(Math.max(0, idx - 5), idx + 1);
    const avg = Math.round(
      window.reduce((sum, item) => sum + item.Nord + item.Mitte + item.Süd, 0) /
        window.length
    );
    return { ...row, avg };
  });
}

function withRollingCategoryPct(rows: RawCategoryMonth[]) {
  return rows.map((row, idx) => {
    const window = rows.slice(Math.max(0, idx - 5), idx + 1);
    const catSums = row.counts.map((_, cIdx) =>
      window.reduce((sum, item) => sum + item.counts[cIdx], 0)
    );
    const grandTotal = catSums.reduce((a, b) => a + b, 0) || 1;
    const exactPcts = catSums.map((s) => (s / grandTotal) * 100);
    const floors = exactPcts.map((p) => Math.floor(p));
    let remainder = 100 - floors.reduce((a, b) => a + b, 0);
    const order = exactPcts
      .map((p, cIdx) => ({ cIdx, frac: p - floors[cIdx] }))
      .sort((a, b) => b.frac - a.frac);
    for (let k = 0; k < order.length && remainder > 0; k += 1) {
      floors[order[k].cIdx] += 1;
      remainder -= 1;
    }
    return { ...row, avgPct: floors };
  });
}

const RAW_UMSATZ_MONATE: RawRevenueMonth[] = [
  // 2025 (Vorjahr: Summe 664.400 € -> +11,8 % Wachstum in 2026)
  { name: "Jan 25", Nord: 21300, Mitte: 18700, Süd: 13000 },
  { name: "Feb 25", Nord: 20000, Mitte: 17800, Süd: 12400 },
  { name: "Mär 25", Nord: 22500, Mitte: 19600, Süd: 13600 },
  { name: "Apr 25", Nord: 20800, Mitte: 18400, Süd: 12900 },
  { name: "Mai 25", Nord: 21900, Mitte: 19200, Süd: 13400 },
  { name: "Jun 25", Nord: 22300, Mitte: 19700, Süd: 13600 },
  { name: "Jul 25", Nord: 21200, Mitte: 19100, Süd: 13800 },
  { name: "Aug 25", Nord: 19800, Mitte: 18100, Süd: 13100 },
  { name: "Sep 25", Nord: 23500, Mitte: 20400, Süd: 14300 },
  { name: "Okt 25", Nord: 24600, Mitte: 21200, Süd: 15100 },
  { name: "Nov 25", Nord: 23900, Mitte: 20700, Süd: 14600 },
  { name: "Dez 25", Nord: 24900, Mitte: 21200, Süd: 13800 },
  // 2026 (Aktuelles Jahr: Summe 742.800 €, Dez = 68.400 €)
  { name: "Jan 26", Nord: 23400, Mitte: 20600, Süd: 14100 },
  { name: "Feb 26", Nord: 21800, Mitte: 19200, Süd: 13200 },
  { name: "Mär 26", Nord: 24900, Mitte: 21400, Süd: 14700 },
  { name: "Apr 26", Nord: 22900, Mitte: 19900, Süd: 13800 },
  { name: "Mai 26", Nord: 24200, Mitte: 21100, Süd: 14500 },
  { name: "Jun 26", Nord: 24500, Mitte: 21500, Süd: 14800 },
  { name: "Jul 26", Nord: 24100, Mitte: 21800, Süd: 15900 },
  { name: "Aug 26", Nord: 22500, Mitte: 20400, Süd: 15400 },
  { name: "Sep 26", Nord: 26800, Mitte: 23100, Süd: 16200 },
  { name: "Okt 26", Nord: 28400, Mitte: 24300, Süd: 17100 },
  { name: "Nov 26", Nord: 27200, Mitte: 23900, Süd: 16800 },
  { name: "Dez 26", Nord: 29100, Mitte: 24500, Süd: 14800 },
];

const RAW_KATEGORIE_VERLAUF: RawCategoryMonth[] = [
  // 2025 (Summe 464 Geräte -> +10,3 % Wachstum in 2026, Dez 25 = 42 -> +9,5 % in Dez 26)
  { name: "Jan 25", counts: [5, 7, 7, 10, 5, 2, 0] },
  { name: "Feb 25", counts: [4, 7, 7, 9, 5, 2, 0] },
  { name: "Mär 25", counts: [5, 7, 8, 10, 5, 2, 1] },
  { name: "Apr 25", counts: [5, 7, 7, 10, 5, 2, 1] },
  { name: "Mai 25", counts: [5, 7, 8, 10, 6, 2, 1] },
  { name: "Jun 25", counts: [4, 7, 8, 11, 6, 2, 1] },
  { name: "Jul 25", counts: [5, 7, 8, 10, 5, 2, 1] },
  { name: "Aug 25", counts: [4, 7, 7, 10, 5, 2, 1] },
  { name: "Sep 25", counts: [5, 7, 8, 11, 6, 3, 1] },
  { name: "Okt 25", counts: [5, 8, 8, 11, 6, 4, 1] },
  { name: "Nov 25", counts: [4, 7, 8, 11, 6, 4, 1] },
  { name: "Dez 25", counts: [4, 7, 8, 11, 7, 4, 1] },
  // 2026 (Spaltensummen = [38, 64, 82, 136, 104, 58, 30] = 512 HG, Dez 26 = 46 HG)
  { name: "Jan 26", counts: [4, 7, 8, 11, 6, 3, 1] },
  { name: "Feb 26", counts: [4, 6, 7, 11, 6, 3, 1] },
  { name: "Mär 26", counts: [4, 7, 8, 12, 7, 4, 1] },
  { name: "Apr 26", counts: [4, 6, 7, 11, 7, 3, 1] },
  { name: "Mai 26", counts: [3, 6, 7, 12, 8, 4, 2] },
  { name: "Jun 26", counts: [3, 6, 7, 11, 8, 5, 2] },
  { name: "Jul 26", counts: [3, 5, 7, 12, 9, 5, 2] },
  { name: "Aug 26", counts: [3, 5, 6, 11, 8, 5, 2] },
  { name: "Sep 26", counts: [3, 5, 7, 11, 10, 6, 3] },
  { name: "Okt 26", counts: [3, 4, 7, 12, 11, 7, 4] },
  { name: "Nov 26", counts: [2, 4, 6, 11, 12, 6, 5] },
  { name: "Dez 26", counts: [2, 3, 5, 11, 12, 7, 6] },
];

export const SCREEN_AUSWERTUNG_DATA = {
  kpis: {
    umsatzMTD: "68.400 €",
    umsatzMTDDelta: "+14,2%",
    umsatzYTD: "742.800 €",
    umsatzYTDDelta: "+11,8%",
    geraeteMTD: 46,
    geraeteMTDDelta: "+9,5%",
    geraeteYTD: 512,
    geraeteYTDDelta: "+10,3%",
  },
  umsatzMonate: withRollingRevenueAvg(RAW_UMSATZ_MONATE),
  kategorien: [
    { name: "Basis", value: 38, color: "#64748b" },
    { name: "Basis +", value: 64, color: "#38bdf8" },
    { name: "Komfort Start", value: 82, color: "#3b82f6" },
    { name: "Komfort", value: 136, color: "#6366f1" },
    { name: "Komfort +", value: 104, color: "#8b5cf6" },
    { name: "Pro", value: 58, color: "#c084fc" },
    { name: "Pro +", value: 30, color: "#f43f5e" },
  ],
  markenVerteilung: [
    { name: "Phonak", value: 174 },
    { name: "Oticon", value: 138 },
    { name: "Signia", value: 106 },
    { name: "Starkey", value: 54 },
    { name: "Widex", value: 40 },
  ],
  // Dual-Axis Monatsverlauf (Abschnitt C: Stückzahl pro Kategorie + Ø 6M %)
  monatsKategorieVerlauf: withRollingCategoryPct(RAW_KATEGORIE_VERLAUF),
};

/* =========================================================
   4.3 SCREEN 3: KUNDEN TOP-ANALYTICS
========================================================= */
export const SCREEN_KUNDEN_DATA = {
  kpis: {
    kundenstamm: "2.480",
    neukundenYtd: 142,
    geburtstage14d: 19,
    hgTraeger: "1.640",
    hgQuote: 66,
    binauralQuote: 84,
    akkuQuote: 68,
    ohneBesuch12m: 318,
    ohneBesuch12mQuote: 19,
    ohneBesuch6To12m: 124,
    betreut12mQuote: 81,
    hoertestOhneHg: 412,
    avgUmsatzHg: "3.420 €",
  },
  geraetealter: [
    { bucket: "< 2 J.", count: 465, color: "#10b981" },
    { bucket: "2–4 J.", count: 410, color: "#0788a6" },
    { bucket: "4–5 J.", count: 235, color: "#6366f1" },
    { bucket: "5–6 J.", count: 248, color: "#f59e0b" },
    { bucket: "≥ 6 J.", count: 282, color: "#ef4444" },
  ],
  markenBestand: [
    { brand: "Phonak", count: 560, share: 34 },
    { brand: "Oticon", count: 445, share: 27 },
    { brand: "Signia", count: 312, share: 19 },
    { brand: "Widex", count: 180, share: 11 },
    { brand: "Starkey", count: 143, share: 9 },
  ],
  stammdatenQualitaet: [
    { label: "Postanschrift vollständig", pct: 96, barClass: "bg-slate-700" },
    { label: "Telefon / Mobil hinterlegt", pct: 91, barClass: "bg-[#0788a6]" },
    { label: "E-Mail-Adresse hinterlegt", pct: 64, barClass: "bg-indigo-500" },
    { label: "DSGVO unterschrieben", pct: 88, barClass: "bg-emerald-500" },
    { label: "Werbeeinwilligung aktiv", pct: 72, barClass: "bg-teal-500" },
  ],
  topKrankenkassen: [
    { name: "TK", count: 492 },
    { name: "AOK", count: 418 },
    { name: "Barmer", count: 305 },
    { name: "DAK", count: 196 },
  ],
};

/* =========================================================
   4.4 SCREEN 4: LAGER TOP-ANALYTICS
========================================================= */
export const SCREEN_LAGER_DATA = {
  kpisByMode: {
    all: {
      aufLager: 118,
      aufLagerSub: "64 Echt · 54 Demo",
      aufLagerVk: "194.200 €",
      inAusprobe: 42,
      ausprobeSub: "28 Echt · 14 Demo",
      ausprobeVk: "78.900 €",
      avgAlterMonate: "5,4 Mon.",
      avgAlterTage: 164,
      langliegerCount: 19,
      langliegerQuote: 16,
      saleCount: 14,
      saleKasseCount: 4,
    },
    real: {
      aufLager: 64,
      aufLagerSub: "100 % Echtgeräte",
      aufLagerVk: "128.600 €",
      inAusprobe: 28,
      ausprobeSub: "Kommissions-/Kaufware",
      ausprobeVk: "54.400 €",
      avgAlterMonate: "4,8 Mon.",
      avgAlterTage: 146,
      langliegerCount: 11,
      langliegerQuote: 17,
      saleCount: 10,
      saleKasseCount: 4,
    },
    demo: {
      aufLager: 54,
      aufLagerSub: "100 % Demopool",
      aufLagerVk: "65.600 €",
      inAusprobe: 14,
      ausprobeSub: "Im Probetragen",
      ausprobeVk: "24.500 €",
      avgAlterMonate: "6,1 Mon.",
      avgAlterTage: 185,
      langliegerCount: 8,
      langliegerQuote: 15,
      saleCount: 4,
      saleKasseCount: 0,
    },
  },
  altersVerlauf: [
    { name: "Jan", gesamt: 7.1, Nord: 6.4, Mitte: 7.3, Süd: 7.8 },
    { name: "Feb", gesamt: 6.9, Nord: 6.2, Mitte: 7.1, Süd: 7.6 },
    { name: "Mär", gesamt: 6.7, Nord: 6.0, Mitte: 6.9, Süd: 7.4 },
    { name: "Apr", gesamt: 6.6, Nord: 5.9, Mitte: 6.8, Süd: 7.2 },
    { name: "Mai", gesamt: 6.4, Nord: 5.7, Mitte: 6.6, Süd: 7.1 },
    { name: "Jun", gesamt: 6.2, Nord: 5.5, Mitte: 6.4, Süd: 6.9 },
    { name: "Jul", gesamt: 6.1, Nord: 5.4, Mitte: 6.3, Süd: 6.8 },
    { name: "Aug", gesamt: 5.9, Nord: 5.2, Mitte: 6.1, Süd: 6.5 },
    { name: "Sep", gesamt: 5.7, Nord: 4.9, Mitte: 5.9, Süd: 6.4 },
    { name: "Okt", gesamt: 5.6, Nord: 4.8, Mitte: 5.8, Süd: 6.2 },
    { name: "Nov", gesamt: 5.5, Nord: 4.7, Mitte: 5.7, Süd: 6.1 },
    { name: "Dez", gesamt: 5.4, Nord: 4.6, Mitte: 5.6, Süd: 6.0 },
  ],
  altersKlassen: [
    { label: "< 3 Mon.", count: 44, color: "#10b981" },
    { label: "3–6 Mon.", count: 32, color: "#0ea5e9" },
    { label: "6–12 Mon.", count: 23, color: "#f59e0b" },
    { label: "> 12 Mon.", count: 19, color: "#f43f5e" },
  ],
  kategorien: [
    { name: "Basis", value: 14, color: "#64748b" },
    { name: "Basis +", value: 18, color: "#38bdf8" },
    { name: "Komfort Start", value: 21, color: "#3b82f6" },
    { name: "Komfort", value: 28, color: "#6366f1" },
    { name: "Komfort +", value: 19, color: "#8b5cf6" },
    { name: "Pro", value: 11, color: "#c084fc" },
    { name: "Pro +", value: 7, color: "#f43f5e" },
  ],
  markenLager: [
    { name: "Phonak", value: 38 },
    { name: "Oticon", value: 31 },
    { name: "Signia", value: 24 },
    { name: "Starkey", value: 14 },
    { name: "Widex", value: 11 },
  ],
};

/* =========================================================
   4.5 SCREEN 5: MITARBEITERAUSWERTUNG
========================================================= */
export interface EmployeePerformance {
  rank: number;
  code: string;
  name: string;
  color: string;
  umsatz: number;
  invoiceUmsatz: number; // falls Anpassung NICHT Vorrang hat
  prevUmsatz: number;
  byFiliale: Partial<Record<"Nord" | "Mitte" | "Süd", number>>;
  geraete: number;
  vorgaenge: number;
  quote: number;
  avgPerDevice: number;
  reassignedCount: number;
  deltaPct: string;
  deltaPositive: boolean;
  deltaAbs: string;
  sharePct: string;
  avgDays: number;
  avgAppts: number;
  daysPerAppt: number;
}

export const SCREEN_MITARBEITER_DATA = {
  teamKpis: {
    teamUmsatz: "742.800 €",
    avgJeMitarbeiter: "148.560 €",
    aktiveAnzahl: 5,
    anpassungsAbgleich: "48.600 €",
    reassignedCount: 19,
    verkaufteGeraete: 512,
    vorgaengeCount: 638,
    teamQuote: "78,4%",
    teamAvgDays: 29.4,
    teamAvgAppts: 4.2,
  },
  ranking: [
    {
      rank: 1,
      code: "MK",
      name: "Miriam Krüger",
      color: "#0c3e5e",
      umsatz: 238400,
      invoiceUmsatz: 221200,
      prevUmsatz: 205500,
      byFiliale: { Nord: 192400, Mitte: 46000 },
      geraete: 168,
      vorgaenge: 194,
      quote: 82,
      avgPerDevice: 1419,
      reassignedCount: 7,
      deltaPct: "+16%",
      deltaPositive: true,
      deltaAbs: "+32.900 €",
      sharePct: "32,1 %",
      avgDays: 24.8,
      avgAppts: 3.8,
      daysPerAppt: 7,
    },
    {
      rank: 2,
      code: "SL",
      name: "Sebastian Lange",
      color: "#0d9488",
      umsatz: 196200,
      invoiceUmsatz: 184400,
      prevUmsatz: 178900,
      byFiliale: { Mitte: 168200, Süd: 28000 },
      geraete: 139,
      vorgaenge: 171,
      quote: 79,
      avgPerDevice: 1412,
      reassignedCount: 6,
      deltaPct: "+10%",
      deltaPositive: true,
      deltaAbs: "+17.300 €",
      sharePct: "26,4 %",
      avgDays: 28.5,
      avgAppts: 4.1,
      daysPerAppt: 7,
    },
    {
      rank: 3,
      code: "AK",
      name: "Annika Keller",
      color: "#6366f1",
      umsatz: 164800,
      invoiceUmsatz: 157200,
      prevUmsatz: 152100,
      byFiliale: { Süd: 164800 },
      geraete: 114,
      vorgaenge: 145,
      quote: 76,
      avgPerDevice: 1446,
      reassignedCount: 4,
      deltaPct: "+8%",
      deltaPositive: true,
      deltaAbs: "+12.700 €",
      sharePct: "22,2 %",
      avgDays: 31.2,
      avgAppts: 4.5,
      daysPerAppt: 7,
    },
    {
      rank: 4,
      code: "TW",
      name: "Tobias Weber",
      color: "#8b5cf6",
      umsatz: 94200,
      invoiceUmsatz: 118400,
      prevUmsatz: 98100,
      byFiliale: { Nord: 62200, Süd: 32000 },
      geraete: 61,
      vorgaenge: 84,
      quote: 73,
      avgPerDevice: 1544,
      reassignedCount: 2,
      deltaPct: "-4%",
      deltaPositive: false,
      deltaAbs: "-3.900 €",
      sharePct: "12,7 %",
      avgDays: 32.6,
      avgAppts: 4.6,
      daysPerAppt: 7,
    },
    {
      rank: 5,
      code: "HR",
      name: "Hannah Richter",
      color: "#f59e0b",
      umsatz: 49200,
      invoiceUmsatz: 61600,
      prevUmsatz: 0,
      byFiliale: { Mitte: 49200 },
      geraete: 30,
      vorgaenge: 44,
      quote: 68,
      avgPerDevice: 1640,
      reassignedCount: 0,
      deltaPct: "NEU",
      deltaPositive: true,
      deltaAbs: "Neu in 2026",
      sharePct: "6,6 %",
      avgDays: 30.1,
      avgAppts: 4.0,
      daysPerAppt: 8,
    },
  ] as EmployeePerformance[],
};

/* =========================================================
   4.6 ERGÄNZENDE MINI-CARD: SMS FEEDBACK & OTOPLASTIK
========================================================= */
export const SAMPLE_SMS_FEEDBACK = {
  kunde: "Sabine Bergmann",
  filiale: "Nord",
  schluessel: "AKU-7M6P-4FX9",
  geraetSnapshot: "Phonak Audéo Infinio R70",
  hoerenSterne: 5,
  komfortSterne: 4,
  gesamtwert: 4.5,
  tags: [
    "Ich verstehe Gespräche deutlich besser",
    "In ruhiger Umgebung top",
    "Bitte um kurzen Rückruf",
  ],
  kommentar:
    "Beim Familienessen viel entspannter verstanden. In der Küche noch minimal scharf.",
  bearbeitetStatus: "Offen · Rückruf-Aufgabe synchronisiert",
};

export const SAMPLE_OTOPLASTIK = {
  auftrag: "OT-2026-418",
  typ: "Ring-Otoplastik Titan / Thermotec (R + L)",
  status: "STL bereit · Zum 3D-Druck",
  smartOmnibarBeispiel: "@Bergmann #Otoplastik anpassen und Rückruf abhaken",
};

export const COBRANDING_THEMES = [
  {
    id: "petrol",
    name: "Praxis-Petrol",
    practice: "hoerakustik mit Durchblick",
    accent: "#0788A6",
    contrastText: "#FFFFFF",
    softBg: "rgba(7, 136, 166, 0.11)",
    surfaceBg: "#F0F8FA",
  },
  {
    id: "blau",
    name: "Akustik-Blau",
    practice: "Nordklang Hörakustik",
    accent: "#008BDA",
    contrastText: "#FFFFFF",
    softBg: "rgba(0, 139, 218, 0.10)",
    surfaceBg: "#F4F8FC",
  },
  {
    id: "bordeaux",
    name: "Meister-Bordeaux",
    practice: "Hörstudio am Markt",
    accent: "#A53860",
    contrastText: "#FFFFFF",
    softBg: "rgba(165, 56, 96, 0.10)",
    surfaceBg: "#FAF4F6",
  },
  {
    id: "terracotta",
    name: "Warm-Terracotta",
    practice: "Klangraum Akustik",
    accent: "#E48454",
    contrastText: "#18181B",
    softBg: "rgba(228, 132, 84, 0.14)",
    surfaceBg: "#FBF6F3",
  },
] as const;

export const AKUSCOPE_ONBOARDING_STEPS = [
  {
    step: "Schritt 1",
    title: "Sicher verbinden",
    description:
      "Du hinterlegst deine AkuWin-Schnittstelle einmalig im AES-256-GCM-verschlüsselten Onboarding-Tresor.",
    accent: "#008BDA",
  },
  {
    step: "Schritt 2",
    title: "Software einrichten",
    description:
      "Filialen, Mitarbeiterkürzel, Rollenrechte (Inhaber vs. Team) und dein Praxis-CI werden eingespielt.",
    accent: "#009EC0",
  },
  {
    step: "Schritt 3",
    title: "Live steuern",
    description:
      "Die Daten der letzten Jahre synchronisieren sich im Hintergrund – ab dem ersten Tag volle Transparenz.",
    accent: "#0EB16A",
  },
] as const;

export interface AkuscopeFaqItem {
  category: "Technik & Alltag" | "Preise & Pakete";
  question: string;
  answer: string;
}

export const AKUSCOPE_FAQS: readonly AkuscopeFaqItem[] = [
  {
    category: "Technik & Alltag",
    question: "Müssen wir AkuWin ersetzen oder das Team neu schulen?",
    answer:
      "Nein. AkuWin bleibt exakt wie gewohnt für Kasse, Abrechnung und Dokumentation im Einsatz. akuscope setzt als ruhiges, visuelles Cockpit darauf auf.",
  },
  {
    category: "Technik & Alltag",
    question:
      "Kann beim Synchronisieren etwas in unserer AkuWin-Datenbank überschrieben werden?",
    answer:
      "Nein. Der Sync liest ausschließlich über die vorgesehene AkuWin-Schnittstelle aus und verändert keine Buchhaltungs- oder Abrechnungsdaten in AkuWin.",
  },
  {
    category: "Technik & Alltag",
    question:
      "Wie sind unsere sensiblen Betriebs- und Patientendaten geschützt?",
    answer:
      "Jeder Betrieb erhält eine eigene, physisch isolierte Mandanten-Datenbank (Cloudflare D1) und ein feines Rechtesystem: Du steuerst pro Mitarbeiter exakt, welche Filiale und welche Kennzahlen sichtbar sind.",
  },
  {
    category: "Technik & Alltag",
    question: "Lohnt sich akuscope auch bei nur 1 oder 2 Filialen?",
    answer:
      "Gerade dort: Wenn du selbst die meiste Zeit in der Anpasskabine stehst, fehlt abends oft die Zeit für Controlling, offene Ausproben und Vertragsbriefe. Schon eine einzige gerettete Versorgung oder wenige verlängerte Serviceverträge decken die Lizenzkosten um ein Vielfaches.",
  },
  {
    category: "Technik & Alltag",
    question: "Kann ich mir akuscope vorher live ansehen?",
    answer:
      "Ja – in einem kurzen 15-Minuten-Einblick (von Meister zu Meister) zeigen wir dir das System direkt am Bildschirm und können auf Wunsch anschließend eine isolierte Demo-Umgebung für dich freischalten.",
  },
  {
    category: "Preise & Pakete",
    question:
      "Gilt der Early-Bird-Preis dauerhaft oder nur im ersten Jahr?",
    answer:
      "Wer bis zum 31.12.2026 abschließt, sichert sich den Early-Bird-Tarif (119 € bzw. 159 € + 5 € je weiterer Filiale netto) dauerhaft für seinen Einstiegs-Vertrag und zahlt 0 € für das regulär 890 € teure Onboarding.",
  },
  {
    category: "Preise & Pakete",
    question:
      "Fallen für zusätzliche Mitarbeiter oder Auszubildende weitere Kosten an?",
    answer:
      "Nein. Jeder Tarif enthält unbegrenzt viele Mitarbeiter-Logins. So bekommt wirklich jede Fachkraft ihren eigenen Zugang für Aufgaben, Kundenakte und Mitarbeiter-Auswertung.",
  },
  {
    category: "Preise & Pakete",
    question: "Welche Kosten entstehen beim SMS-Kundenfeedback?",
    answer:
      "Die komplette Feedback-Plattform inkl. Einmal-Links, Praxis-Branding und Aufgaben-Synchronisation ist in Pro enthalten. Lediglich die reinen SMS-Gebühren (wenige Cent pro SMS) laufen direkt über deinen eigenen seven.io-Account.",
  },
  {
    category: "Preise & Pakete",
    question:
      "Kann ich später von Basis auf Pro wechseln oder Filialen ergänzen?",
    answer:
      "Ja, jederzeit. Zusätzliche Standorte oder der Wechsel von Basis auf Pro lassen sich ohne Datenverlust oder Neuinstallation per Knopfdruck freischalten.",
  },
];

/* =========================================================
   6. PRICING, FILIAL-RECHNER & FEATURE-MATRIX
========================================================= */
export const AKUSCOPE_PRICING_CAMPAIGN = {
  title: "Jahresendangebot bis 31.12.2026",
  highlightText:
    "Dauerhaft 100 € / Monat Early-Bird-Vorteil auf Basis & Pro – plus 890 € Onboarding geschenkt (2.090 € Ersparnis im 1. Jahr).",
  headline: "Klare Preise. Nur +5 € für jede weitere Filiale.",
  subheadline:
    "Keine versteckten Pro-Mitarbeiter-Gebühren, keine Überraschungen: Alle Team-Logins, dein eigenes Praxis-CI und eine physisch isolierte Datenbank sind immer inklusive.",
  trustBadges: [
    "Unbegrenzte Mitarbeiter-Zugänge",
    "Eigene Mandanten-Datenbank (DSGVO)",
    "In 24 Std. ohne AkuWin-Umbau startklar",
  ],
} as const;

export interface PricingPlanItem {
  id: "basis" | "pro" | "enterprise";
  name: string;
  tagline: string;
  targetAudience: string;
  recommended: boolean;
  badgeTop: string;
  listBaseMonthly?: number;
  earlyBirdBaseMonthly?: number;
  addonPerAdditionalBranch?: number;
  priceDisplay?: string;
  priceSubline: string;
  onboardingNotice: string;
  onboardingStrike?: string;
  ctaLabel: string;
  highlights: { text: string; statusBadge?: string }[];
}

export const AKUSCOPE_PRICING_PLANS: readonly PricingPlanItem[] = [
  {
    id: "basis",
    name: "Basis",
    tagline: "Voller Praxis-, Zahlen- & Lagerüberblick",
    targetAudience:
      "Für Betriebe, die Anpassungen, Umsatz, Kundenbestand & Team-Aufgaben auf einen Blick steuern wollen.",
    recommended: false,
    badgeTop: "Early-Bird: -100 € / Mon.",
    listBaseMonthly: 219,
    earlyBirdBaseMonthly: 119,
    addonPerAdditionalBranch: 5,
    priceSubline: "inkl. 1. Standort (+ 5 € je weiterer Filiale)",
    onboardingNotice: "Onboarding: 0 € bis 31.12.2026",
    onboardingStrike: "statt 890 €",
    ctaLabel: "Basis zum Early-Bird-Preis anfragen",
    highlights: [
      {
        text: "Anpassungs-Radar & Forecast inkl. Audiogramm & Preiskategorien (Basis bis Pro +)",
      },
      {
        text: "Auswertungen (MTD / YTD) für Umsätze, Marken & Preisklassen inkl. Google-Bewertungen",
      },
      {
        text: "Kunden-Top-Analysen & 360°-Akte inkl. Gerätealter, Krankenkassen & Geo-Karte",
      },
      {
        text: "Lagergeräte-Analyse & Artikelstamm inkl. Liegedauer & Langlieger-Radar",
      },
      {
        text: "Tagesbetrieb: Kalender, Aufgaben (Mein Tag + SmartOmnibar) & Bestellungen",
      },
      { text: "Unbegrenzte Mitarbeiter & eigenes Praxis-CI" },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Aktive Steuerung, Marge & Kundenbindung",
    targetAudience:
      "Für ambitionierte Betriebe & Mehrfilialisten mit Fokus auf Deckungsbeiträge, Verträge, Team & Feedback.",
    recommended: true,
    badgeTop: "Empfohlen · Meistgewählt",
    listBaseMonthly: 259,
    earlyBirdBaseMonthly: 159,
    addonPerAdditionalBranch: 5,
    priceSubline: "inkl. 1. Standort (+ 5 € je weiterer Filiale)",
    onboardingNotice: "Onboarding & Briefkopf-Setup: 0 € bis 31.12.2026",
    onboardingStrike: "statt 890 €",
    ctaLabel: "Pro zum Early-Bird-Preis sichern",
    highlights: [
      { text: "Alles aus Basis inklusive" },
      {
        text: "Mitarbeiter-Cockpit inkl. „Anpassung hat Vorrang“-Umsatzabgleich & Effizienz-Analyse",
      },
      {
        text: "Netto-Profitabilitäts-Cockpit (EK-Matching, Filial-Fixkosten & Deckungsbeiträge)",
      },
      {
        text: "Vertrags-Radar & DIN-5008-Studio (28-Tage-Vorlauf, Treuebonus & SEPA-Mandat)",
      },
      {
        text: "SMS-Kundenfeedback inkl. Rückruf-Aufgaben-Sync (über eigenen seven.io-Account)",
      },
      { text: "HNO-Netzwerk-Analyse (Zuweiser- & Verordnungsauswertung)" },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Maßgeschneidert für Filialisten",
    targetAudience:
      "Für Hörakustik-Gruppen und Verbünde ab 10+ Standorten oder mit eigenem 3D-Otoplastik-Labor.",
    recommended: false,
    badgeTop: "Ab 10+ Standorten",
    priceDisplay: "Individuell",
    priceSubline: "Volumenpaket & maßgeschneiderte Konditionen",
    onboardingNotice:
      "Gruppen-Onboarding & Setup bis 31.12.2026 nach Absprache kostenfrei",
    ctaLabel: "Individuelles Angebot anfragen",
    highlights: [
      { text: "Alles aus Pro inklusive" },
      {
        text: "Otoplastik-Labor & 3D-STL-Portal inklusive (Labor-Webhooks, Status & 3D-Viewer)",
        statusBadge: "Bald verfügbar",
      },
      {
        text: "Gruppen- & Regional-Rollouts (Filialcluster & individuelle Rechteprofile)",
      },
      { text: "Individuelle Kennzahlen & Reports nach Absprache" },
      { text: "Persönlicher Ansprechpartner & Priority-Support" },
      { text: "Early-Bird-Gruppenkonditionen bei Abschluss bis 31.12.2026" },
    ],
  },
];

export interface PricingAddonItem {
  id: string;
  name: string;
  price: string;
  scope: string;
  description: string;
  statusBadge?: string;
}

export const AKUSCOPE_PRICING_ADDONS: readonly PricingAddonItem[] = [
  {
    id: "otoplastik_lab",
    name: "Otoplastik & 3D-STL-Labor",
    price: "+ 39 € / Monat",
    scope: "pauschal pro Betrieb · im Enterprise-Paket bereits enthalten",
    statusBadge: "Bald verfügbar",
    description:
      "Labor-Webhook-Anbindung, automatische Auftrags-Timeline vom Abdruck bis zur Zustellung, integrierter 3D-STL-Viewer & Inhouse-Druck-Tracking.",
  },
  {
    id: "sms_feedback",
    name: "SMS-Kundenfeedback (für Basis)",
    price: "+ 29 € / Monat",
    scope: "im Pro-Tarif bereits inklusive",
    description:
      "Personalisierte Einmal-Feedback-Links via seven.io im Praxis-CI inkl. Mitarbeiterfoto, Ausprobegeräte-Snapshot & automatischer Rückruf-Aufgabe (SMS-Centkosten direkt über eigenen seven.io-Account).",
  },
];

export type MatrixCellValue =
  | { type: "yes" }
  | { type: "no" }
  | { type: "text"; label: string; highlight?: "emerald" | "amber" | "slate" };

export interface FeatureMatrixGroup {
  groupTitle: string;
  rows: {
    label: string;
    boldLabel?: boolean;
    statusBadge?: string;
    basis: MatrixCellValue;
    pro: MatrixCellValue;
    enterprise: MatrixCellValue;
  }[];
}

const YES: MatrixCellValue = { type: "yes" };
const NO: MatrixCellValue = { type: "no" };

export const AKUSCOPE_FEATURE_MATRIX_GROUPS: readonly FeatureMatrixGroup[] = [
  {
    groupTitle: "1. Anpassungen & Kundenakte",
    rows: [
      {
        label:
          "Anpassungs-Radar & Vorgangsübersicht (nach Filiale, Mitarbeiter, Status)",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Interaktiver Preiskategorie- & Forecast-Rechner (Basis – Pro +, GKV/Privat)",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Audiogramm-Viewer (Luft- & Knochenleitung, PTA4, Hörverlust-Fläche)",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Beratungs-Bewertung (Motivation, Sprachverstehen, Handhabung → Score)",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label: "Sprachnotizen & Diktat-Funktion direkt am Vorgang",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "360°-Kundenverzeichnis inkl. Top-KPIs (Kundenstamm, Akku-Anteil, Ohne Besuch >12 M.)",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Gerätealter-Verteilung, Markenbestand & Stammdaten-/DSGVO-Qualitätscheck",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Geo-Patientenkarte mit Einzugsgebiets-Clustering & Demografie-Pyramide",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
    ],
  },
  {
    groupTitle: "2. Auswertungen & Controlling",
    rows: [
      {
        label:
          "Ausblick-KPIs (MTD/YTD Vorgänge, offene Vorgänge, Geräte „am Ohr“)",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Aktuelle Zahlen (MTD/YTD Netto-Umsatz, verkaufte Hörgeräte, Vorjahres-Delta)",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label: "Monatsverlauf-Charts inkl. Ø 6 Monate-Trendlinie & Abschlussquoten",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Preisklassen-Donut & Kategorie-Monatsverlauf (Dual-Axis Stückzahl + Trend-%)",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Markenverteilung mit Hersteller-Logos & Google-Bewertungen im Dashboard",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Mitarbeiter-Cockpit (Umsatz-/Stückzahlranking, Vorjahres-Schattenbalken)",
        boldLabel: true,
        basis: NO,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "„Anpassung hat Vorrang“-Abgleich (faire Umsatzgutschrift bei Fremdfakturierung)",
        boldLabel: true,
        basis: NO,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Anpassungs-Effizienz-Analyse (Ø Tage & Ø Termine je Mitarbeiter vs. Team-Ø)",
        boldLabel: true,
        basis: NO,
        pro: YES,
        enterprise: YES,
      },
      {
        label: "6-Monats-Ø-Verkaufspreis pro Hörgerät im Mitarbeitervergleich",
        boldLabel: true,
        basis: NO,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Netto-Profitabilitäts-Cockpit (Varianten-EK-Matching, Fixkosten & Marge)",
        boldLabel: true,
        basis: NO,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "HNO-Netzwerk-Analyse (Zuweiser, Verordnungen & Stammkunden nach Ärzten)",
        boldLabel: true,
        basis: NO,
        pro: YES,
        enterprise: YES,
      },
    ],
  },
  {
    groupTitle: "3. Verträge & Kundenfeedback",
    rows: [
      {
        label:
          "Vertrags-Radar (28-Tage-Frühwarnsystem für Servicepakete, Abos & Garantien)",
        boldLabel: true,
        basis: NO,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "DIN-5008 Anschreiben-Studio inkl. Treuebonus-Rechner & SEPA-Mandatsdruck",
        boldLabel: true,
        basis: NO,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "SMS-Kundenfeedback-Funnel (personalisierte Einmal-Links im Praxis-CI)",
        boldLabel: true,
        basis: { type: "text", label: "Add-on (+29 €)", highlight: "slate" },
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Feedback-Posteingang, 1-Klick-Archiv & Aufgaben-Sync (Aufgaben ↔ Feedbacks)",
        boldLabel: true,
        basis: { type: "text", label: "Add-on (+29 €)", highlight: "slate" },
        pro: YES,
        enterprise: YES,
      },
    ],
  },
  {
    groupTitle: "4. Tagesbetrieb, Lager & Labor",
    rows: [
      {
        label: "Kalender-Übersicht & Team-Board (Aktuelles)",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Aufgaben-Cockpit (Mein Tag), SmartOmnibar (@Kunde #Artikel) & Alters-Ampel",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label: "Bestellverwaltung pro Filiale inkl. Archiv & Filial-Zähler",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Lagergeräte-Analyse (Auf Lager, In Ausprobe, Ø Lageralter, Sale-Geräte, SN)",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label: "Artikelstamm & Hersteller-Katalog",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Otoplastik-Labor & 3D-STL-Portal (Webhook, Status-Timeline & 3D-Viewer)",
        boldLabel: true,
        statusBadge: "Bald verfügbar",
        basis: { type: "text", label: "Add-on (+39 €)", highlight: "slate" },
        pro: { type: "text", label: "Add-on (+39 €)", highlight: "slate" },
        enterprise: YES,
      },
    ],
  },
  {
    groupTitle: "5. Technik, Sicherheit & Support",
    rows: [
      {
        label:
          "Automatischer AkuWin-Hintergrund-Sync (nur lesend, kein Risiko für AkuWin-DB)",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Physisch isolierte Mandanten-Datenbank (Cloudflare D1) & AES-256-GCM Tresor",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Unbegrenzte Mitarbeiter-Accounts & feines Filial-/Rollen-Rechtesystem (RBAC)",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label:
          "Eigenes Praxis-Co-Branding (Logo, Hausfarbe, Kontrast-Engine, Mitarbeiterfotos)",
        basis: YES,
        pro: YES,
        enterprise: YES,
      },
      {
        label: "Individuelle Reports, Gruppen-Rollout & Priority-Support",
        basis: NO,
        pro: NO,
        enterprise: YES,
      },
      {
        label: "Einmaliges Onboarding & AkuWin-Setup (regulär 890 €)",
        basis: { type: "text", label: "0 € bis 31.12.", highlight: "emerald" },
        pro: { type: "text", label: "0 € bis 31.12.", highlight: "emerald" },
        enterprise: {
          type: "text",
          label: "Nach Absprache",
          highlight: "slate",
        },
      },
    ],
  },
];
