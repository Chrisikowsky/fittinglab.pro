"use client";

import { useState } from "react";
import { Ear, Euro, Layers, TrendingUp } from "lucide-react";
import {
  FILIAL_COLORS,
  PRICE_CATEGORIES,
  SCREEN_AUSWERTUNG_DATA,
} from "@/data/akuscope";
import {
  AnalyticsCard,
  DonutChartSvg,
  KpiTopCard,
  ManufacturerLogo,
  TabHeader,
} from "@/components/akuscope/AkuScopeUiParts";
import { cn } from "@/lib/utils";

export function ScreenAuswertung() {
  const {
    kpis,
    umsatzMonate,
    kategorien,
    markenVerteilung,
    monatsKategorieVerlauf,
  } = SCREEN_AUSWERTUNG_DATA;

  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [hoveredMonthIdx, setHoveredMonthIdx] = useState<number | null>(null);
  const [hoveredCatMonthIdx, setHoveredCatMonthIdx] = useState<number | null>(
    null
  );
  const [showBars, setShowBars] = useState(true);
  const [showAvgArea, setShowAvgArea] = useState(true);

  const windowSize = 12;
  const maxRevOffset = Math.max(0, umsatzMonate.length - windowSize);
  const maxCatOffset = Math.max(0, monatsKategorieVerlauf.length - windowSize);
  const [revOffset, setRevOffset] = useState(maxRevOffset);
  const [catOffset, setCatOffset] = useState(maxCatOffset);

  const visibleRevenueMonths = umsatzMonate.slice(
    revOffset,
    revOffset + windowSize
  );
  const visibleCatMonths = monatsKategorieVerlauf.slice(
    catOffset,
    catOffset + windowSize
  );

  const selectedCatObj = kategorien.find((k) => k.name === selectedCat);
  const catMultiplier = selectedCatObj ? selectedCatObj.value / 512 : 1;

  // Dual-Axis Monthly Chart geometry
  const dualW = 760;
  const dualH = 216;
  const padL = 32;
  const padR = 36;
  const padT = 14;
  const padB = 28;
  const plotW = dualW - padL - padR;
  const plotH = dualH - padT - padB;
  const maxUnits = 60;

  const buildSmoothCurveForward = (pts: { x: number; y: number }[]) => {
    if (pts.length === 0) return "";
    let d = `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i += 1) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const mx = (p0.x + p1.x) / 2;
      d += ` C ${mx.toFixed(1)},${p0.y.toFixed(1)} ${mx.toFixed(1)},${p1.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`;
    }
    return d;
  };

  const buildStackedAreaPaths = (catIdx: number) => {
    const len = visibleCatMonths.length;
    const colW = plotW / len;
    const rawTop: { x: number; y: number }[] = [];
    const rawBot: { x: number; y: number }[] = [];

    visibleCatMonths.forEach((m, i) => {
      const x = padL + i * colW + colW / 2;
      const sumBelow = m.avgPct.slice(0, catIdx).reduce((a, b) => a + b, 0);
      const sumTop = sumBelow + m.avgPct[catIdx];
      const yTop = padT + (1 - sumTop / 100) * plotH;
      const yBot = padT + (1 - sumBelow / 100) * plotH;
      rawTop.push({ x, y: yTop });
      rawBot.push({ x, y: yBot });
    });

    const topPts = [
      { x: padL, y: rawTop[0]?.y ?? padT },
      ...rawTop,
      { x: dualW - padR, y: rawTop[rawTop.length - 1]?.y ?? padT },
    ];
    const botPts = [
      { x: padL, y: rawBot[0]?.y ?? padT + plotH },
      ...rawBot,
      { x: dualW - padR, y: rawBot[rawBot.length - 1]?.y ?? padT + plotH },
    ];

    const topPath = buildSmoothCurveForward(topPts);
    const botRev = [...botPts].reverse();
    let botReturnCmd = `L ${botRev[0].x.toFixed(1)},${botRev[0].y.toFixed(1)}`;
    for (let i = 0; i < botRev.length - 1; i += 1) {
      const p0 = botRev[i];
      const p1 = botRev[i + 1];
      const mx = (p0.x + p1.x) / 2;
      botReturnCmd += ` C ${mx.toFixed(1)},${p0.y.toFixed(1)} ${mx.toFixed(1)},${p1.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`;
    }

    return {
      fillPath: `${topPath} ${botReturnCmd} Z`,
      topStrokePath: topPath,
    };
  };

  return (
    <div className="space-y-6">
      <TabHeader
        title="Aktuelle Zahlen (YTD)"
        subtitle="Brutto-/Netto-Umsätze, Preisklassen-Mix und Herstellerverteilung im Überblick."
      />

      {/* ABSCHNITT A: 4 KPI-CARDS + NETTO-UMSATZ PRO MONAT */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiTopCard
          title="Aktueller Monatsumsatz"
          value={kpis.umsatzMTD}
          badge={kpis.umsatzMTDDelta}
          badgeTone="emerald"
          icon={<Euro className="h-4 w-4" />}
          bottomLeft={
            <span className="text-slate-500">
              vs. gleicher Vorjahresmonat (MTD)
            </span>
          }
        />
        <KpiTopCard
          title="Jahresumsatz (YTD)"
          value={kpis.umsatzYTD}
          badge={kpis.umsatzYTDDelta}
          badgeTone="emerald"
          icon={<TrendingUp className="h-4 w-4" />}
          bottomLeft={
            <span className="text-slate-500">vs. gleicher Vorjahreszeitraum</span>
          }
        />
        <KpiTopCard
          title="Verkaufte Hörgeräte (MTD)"
          value={kpis.geraeteMTD}
          badge={kpis.geraeteMTDDelta}
          badgeTone="emerald"
          icon={<Ear className="h-4 w-4" />}
          bottomLeft={<span className="text-slate-500">aktueller Monat</span>}
        />
        <KpiTopCard
          title="Verkaufte Hörgeräte (YTD)"
          value={kpis.geraeteYTD}
          badge={kpis.geraeteYTDDelta}
          badgeTone="emerald"
          icon={<Layers className="h-4 w-4" />}
          bottomLeft={<span className="text-slate-500">kumuliert in 2026</span>}
        />
      </div>

      {/* Netto-Umsatz pro Monat (Stacked Filial Bars + Ø 6 Mon. Linie) */}
      <AnalyticsCard>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h4 className="text-sm font-bold text-slate-900">
              Netto-Umsatz pro Monat
            </h4>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
              +11,8 % Trend
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-slate-600">
              {visibleRevenueMonths[0]?.name} –{" "}
              {visibleRevenueMonths[visibleRevenueMonths.length - 1]?.name} (12 Mon.)
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium">
            <button
              type="button"
              onClick={() => {
                setHoveredMonthIdx(null);
                setRevOffset((o) => Math.max(0, o - 6));
              }}
              disabled={revOffset === 0}
              className={cn(
                "rounded-lg border px-2.5 py-1 transition",
                revOffset === 0
                  ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
                  : "cursor-pointer border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              ← Ältere
            </button>
            <button
              type="button"
              onClick={() => {
                setHoveredMonthIdx(null);
                setRevOffset((o) => Math.min(maxRevOffset, o + 6));
              }}
              disabled={revOffset >= maxRevOffset}
              className={cn(
                "rounded-lg border px-2.5 py-1 transition",
                revOffset >= maxRevOffset
                  ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
                  : "cursor-pointer border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              Neuere →
            </button>
          </div>
        </div>

        <div className="relative">
          <svg viewBox="0 0 760 220" className="w-full h-auto">
            {[0, 20000, 40000, 60000, 80000].map((val) => {
              const y = 185 - (val / 80000) * 165;
              return (
                <g key={val}>
                  <line
                    x1={48}
                    y1={y}
                    x2={744}
                    y2={y}
                    stroke="#e2e8f0"
                    strokeDasharray="2 2"
                  />
                  <text
                    x={42}
                    y={y + 3}
                    textAnchor="end"
                    className="fill-slate-400 font-mono text-[9.5px]"
                  >
                    {val === 0 ? "0 €" : `${val / 1000}k`}
                  </text>
                </g>
              );
            })}

            {visibleRevenueMonths.map((m, i) => {
              const colW = (744 - 60) / visibleRevenueMonths.length;
              const barW = 32;
              const x = 60 + i * colW + (colW - barW) / 2;
              const hNord = (m.Nord / 80000) * 165;
              const hMitte = (m.Mitte / 80000) * 165;
              const hSued = (m.Süd / 80000) * 165;
              const topY = 185 - hNord - hMitte - hSued;
              const botY = 185 - hNord - hMitte;
              const r = Math.max(0, Math.min(5, hSued, barW / 2));

              return (
                <g
                  key={m.name}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredMonthIdx(i)}
                  onMouseLeave={() => setHoveredMonthIdx(null)}
                >
                  <rect
                    x={x}
                    y={185 - hNord}
                    width={barW}
                    height={hNord}
                    fill={FILIAL_COLORS.Nord}
                    opacity={hoveredMonthIdx !== null && hoveredMonthIdx !== i ? 0.55 : 1}
                  />
                  <rect
                    x={x}
                    y={botY}
                    width={barW}
                    height={hMitte}
                    fill={FILIAL_COLORS.Mitte}
                    opacity={hoveredMonthIdx !== null && hoveredMonthIdx !== i ? 0.55 : 1}
                  />
                  <path
                    d={`M ${x},${topY + r}
                        Q ${x},${topY} ${x + r},${topY}
                        L ${x + barW - r},${topY}
                        Q ${x + barW},${topY} ${x + barW},${topY + r}
                        L ${x + barW},${botY}
                        L ${x},${botY} Z`}
                    fill={FILIAL_COLORS.Süd}
                    opacity={hoveredMonthIdx !== null && hoveredMonthIdx !== i ? 0.55 : 1}
                  />
                  <text
                    x={x + barW / 2}
                    y={204}
                    textAnchor="middle"
                    className="fill-slate-500 font-mono text-[9.5px]"
                  >
                    {m.name}
                  </text>
                </g>
              );
            })}

            {/* Ø Gesamtumsatz (6 Mon.) Linie */}
            <polyline
              fill="none"
              stroke="#64748b"
              strokeWidth={3}
              points={visibleRevenueMonths
                .map((m, i) => {
                  const colW = (744 - 60) / visibleRevenueMonths.length;
                  const cx = 60 + i * colW + colW / 2;
                  const cy = 185 - (m.avg / 80000) * 165;
                  return `${cx.toFixed(1)},${cy.toFixed(1)}`;
                })
                .join(" ")}
            />
            {visibleRevenueMonths.map((m, i) => {
              const colW = (744 - 60) / visibleRevenueMonths.length;
              const cx = 60 + i * colW + colW / 2;
              const cy = 185 - (m.avg / 80000) * 165;
              return (
                <circle
                  key={`avg-${m.name}`}
                  cx={cx}
                  cy={cy}
                  r={3.5}
                  fill="#ffffff"
                  stroke="#64748b"
                  strokeWidth={2.25}
                />
              );
            })}
          </svg>

          {hoveredMonthIdx !== null && visibleRevenueMonths[hoveredMonthIdx] && (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs shadow-2xs">
              <span className="font-bold text-slate-900">
                {visibleRevenueMonths[hoveredMonthIdx].name}
              </span>
              <div className="flex flex-wrap gap-3 font-mono text-[11px]">
                <span style={{ color: FILIAL_COLORS.Nord }}>
                  Nord: {visibleRevenueMonths[hoveredMonthIdx].Nord.toLocaleString("de-DE")} €
                </span>
                <span style={{ color: FILIAL_COLORS.Mitte }}>
                  Mitte: {visibleRevenueMonths[hoveredMonthIdx].Mitte.toLocaleString("de-DE")} €
                </span>
                <span style={{ color: FILIAL_COLORS.Süd }}>
                  Süd: {visibleRevenueMonths[hoveredMonthIdx].Süd.toLocaleString("de-DE")} €
                </span>
                <span className="font-semibold text-slate-700">
                  Gesamt:{" "}
                  {(
                    visibleRevenueMonths[hoveredMonthIdx].Nord +
                    visibleRevenueMonths[hoveredMonthIdx].Mitte +
                    visibleRevenueMonths[hoveredMonthIdx].Süd
                  ).toLocaleString("de-DE")}{" "}
                  €
                </span>
                <span className="font-bold text-slate-600">
                  Ø 6M: {visibleRevenueMonths[hoveredMonthIdx].avg.toLocaleString("de-DE")} €
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: FILIAL_COLORS.Nord }}
            />
            Nord
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: FILIAL_COLORS.Mitte }}
            />
            Mitte
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: FILIAL_COLORS.Süd }}
            />
            Süd
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
            <span className="h-0.5 w-4 bg-[#64748b]" /> Ø Gesamtumsatz (6 Mon.)
          </span>
        </div>
      </AnalyticsCard>

      {/* ABSCHNITT B: DONUT KATEGORIEN & HORIZONTALE MARKEN MIT LOGOS */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Links: Hörgeräte nach Kategorie */}
        <AnalyticsCard>
          <h4 className="text-sm font-bold text-slate-900">
            Hörgeräte nach Kategorie
          </h4>
          <p className="mt-0.5 text-xs text-slate-500">
            Klick auf eine Stufe filtert die Markenverteilung daneben.
          </p>

          <div className="my-5 flex justify-center">
            <DonutChartSvg
              slices={kategorien}
              centerTitle={selectedCat ? selectedCat : "Gesamt"}
              centerValue={String(selectedCatObj ? selectedCatObj.value : 512)}
              centerSub="Hörgeräte"
              selectedName={selectedCat}
              onSelect={(name) =>
                setSelectedCat((prev) => (prev === name ? null : name))
              }
            />
          </div>

          <div className="flex flex-wrap justify-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCat(null)}
              className={cn(
                "rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer",
                selectedCat === null
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              Alle (512)
            </button>
            {kategorien.map((k) => {
              const active = selectedCat === k.name;
              return (
                <button
                  key={k.name}
                  type="button"
                  onClick={() => setSelectedCat(active ? null : k.name)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer",
                    active
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  )}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: k.color }}
                  />
                  <span>{k.name}</span>
                  <span className="font-mono text-[10px] opacity-75">
                    {k.value}
                  </span>
                </button>
              );
            })}
          </div>
        </AnalyticsCard>

        {/* Rechts: Verkaufte Geräte nach Marke (inkl. Hersteller-PNGs) */}
        <AnalyticsCard>
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-slate-900">
              Verkaufte Geräte nach Marke
            </h4>
            <span
              style={
                selectedCatObj
                  ? { backgroundColor: selectedCatObj.color, color: "#FFFFFF" }
                  : undefined
              }
              className={cn(
                "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                !selectedCatObj && "bg-slate-100 text-slate-600"
              )}
            >
              {selectedCat ? selectedCat : "Alle Kategorien"}
            </span>
          </div>

          <div className="mt-6 space-y-4">
            {markenVerteilung.map((m) => {
              const val = Math.max(2, Math.round(m.value * catMultiplier));
              const maxVal = Math.max(
                2,
                Math.round(markenVerteilung[0].value * catMultiplier)
              );
              const widthPct = Math.round((val / maxVal) * 100);

              return (
                <div key={m.name} className="grid grid-cols-12 items-center gap-3">
                  <div className="col-span-3 flex items-center justify-end pr-1">
                    <ManufacturerLogo brand={m.name} />
                  </div>
                  <div className="col-span-7 h-6 rounded-r-md bg-slate-100/70">
                    <div
                      className="h-full rounded-r-md bg-[#8b5cf6] transition-all duration-300"
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                  <div className="col-span-2 text-right font-mono text-xs font-bold text-slate-800">
                    {val}
                  </div>
                </div>
              );
            })}
          </div>
        </AnalyticsCard>
      </div>

      {/* ABSCHNITT C: HÖRGERÄTE NACH KATEGORIE (MONATSVERLAUF - DUAL Y-AXIS) */}
      <AnalyticsCard>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h4 className="text-sm font-bold text-slate-900">
              Hörgeräte nach Kategorie (Monatsverlauf)
            </h4>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-slate-600">
              {visibleCatMonths[0]?.name} –{" "}
              {visibleCatMonths[visibleCatMonths.length - 1]?.name} (12 Mon.)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[11px]">
              <label className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={showBars}
                  onChange={(e) => setShowBars(e.target.checked)}
                  className="accent-[#0788a6]"
                />
                Monatsbalken (Stückzahl)
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={showAvgArea}
                  onChange={(e) => setShowAvgArea(e.target.checked)}
                  className="accent-[#0788a6]"
                />
                Ø 6 Monate in % (Hintergrund)
              </label>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-medium">
              <button
                type="button"
                onClick={() => {
                  setHoveredCatMonthIdx(null);
                  setCatOffset((o) => Math.max(0, o - 6));
                }}
                disabled={catOffset === 0}
                className={cn(
                  "rounded-lg border px-2 py-1 transition",
                  catOffset === 0
                    ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
                    : "cursor-pointer border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                )}
              >
                ← Ältere
              </button>
              <button
                type="button"
                onClick={() => {
                  setHoveredCatMonthIdx(null);
                  setCatOffset((o) => Math.min(maxCatOffset, o + 6));
                }}
                disabled={catOffset >= maxCatOffset}
                className={cn(
                  "rounded-lg border px-2 py-1 transition",
                  catOffset >= maxCatOffset
                    ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
                    : "cursor-pointer border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                )}
              >
                Neuere →
              </button>
            </div>
          </div>
        </div>

        <svg viewBox={`0 0 ${dualW} ${dualH}`} className="w-full h-auto">
          {/* Rechte Y-Achse (0-100%) + Gitterlinien */}
          {[0, 25, 50, 75, 100].map((pct) => {
            const y = padT + (1 - pct / 100) * plotH;
            return (
              <g key={pct}>
                <line
                  x1={padL}
                  y1={y}
                  x2={dualW - padR}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeDasharray={pct === 0 ? undefined : "2 2"}
                />
                <text
                  x={dualW - padR + 6}
                  y={y + 3}
                  className="fill-slate-400 font-mono text-[8.5px]"
                >
                  {pct}%
                </text>
              </g>
            );
          })}

          {/* Linke Y-Achse (Stückzahl: fluchtet exakt mit 0/25/50/75/100%) */}
          {[0, 15, 30, 45, 60].map((u) => {
            const y = padT + (1 - u / maxUnits) * plotH;
            return (
              <text
                key={u}
                x={padL - 6}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-500 font-mono text-[8.5px]"
              >
                {u}
              </text>
            );
          })}

          {/* Hintergrund: Gestapelte Flächen Ø 6 Monate in % (sanfte monotone Kurven) */}
          {showAvgArea &&
            PRICE_CATEGORIES.map((cat, cIdx) => {
              const { fillPath, topStrokePath } = buildStackedAreaPaths(cIdx);
              const isTopArea = cIdx === PRICE_CATEGORIES.length - 1;
              return (
                <g key={`area-${cat.name}`}>
                  <path
                    d={fillPath}
                    fill={cat.color}
                    fillOpacity={0.16}
                  />
                  {!isTopArea && (
                    <path
                      d={topStrokePath}
                      fill="none"
                      stroke={cat.color}
                      strokeOpacity={0.35}
                      strokeWidth={1.15}
                    />
                  )}
                </g>
              );
            })}

          {/* Vordergrund: Gestapelte Monatsbalken (nur oben abgerundet, unten bündig) */}
          {showBars &&
            visibleCatMonths.map((m, mIdx) => {
              const colW = plotW / visibleCatMonths.length;
              const barW = 28;
              const x = padL + mIdx * colW + (colW - barW) / 2;
              let accY = padT + plotH;
              const topNonZeroIdx = m.counts.reduce(
                (acc, c, idx) => (c > 0 ? idx : acc),
                -1
              );
              const dimmed =
                hoveredCatMonthIdx !== null && hoveredCatMonthIdx !== mIdx;

              return (
                <g
                  key={`bars-${m.name}`}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredCatMonthIdx(mIdx)}
                  onMouseLeave={() => setHoveredCatMonthIdx(null)}
                  opacity={dimmed ? 0.55 : 1}
                >
                  {m.counts.map((cnt, cIdx) => {
                    if (cnt <= 0) return null;
                    const h = (cnt / maxUnits) * plotH;
                    const y = accY - h;
                    accY = y;
                    const isTop = cIdx === topNonZeroIdx;

                    if (isTop) {
                      const r = Math.max(0, Math.min(4.5, h, barW / 2));
                      return (
                        <path
                          key={`${m.name}-${cIdx}`}
                          d={`M ${x},${y + r}
                              Q ${x},${y} ${x + r},${y}
                              L ${x + barW - r},${y}
                              Q ${x + barW},${y} ${x + barW},${y + r}
                              L ${x + barW},${y + h}
                              L ${x},${y + h} Z`}
                          fill={PRICE_CATEGORIES[cIdx].color}
                        />
                      );
                    }

                    return (
                      <rect
                        key={`${m.name}-${cIdx}`}
                        x={x}
                        y={y}
                        width={barW}
                        height={h}
                        fill={PRICE_CATEGORIES[cIdx].color}
                      />
                    );
                  })}
                </g>
              );
            })}

          {/* X-Achse Monatsbeschriftung (immer sichtbar) */}
          {visibleCatMonths.map((m, mIdx) => {
            const colW = plotW / visibleCatMonths.length;
            const cx = padL + mIdx * colW + colW / 2;
            return (
              <text
                key={`label-${m.name}`}
                x={cx}
                y={dualH - 8}
                textAnchor="middle"
                className="fill-slate-500 font-mono text-[9px]"
              >
                {m.name}
              </text>
            );
          })}
        </svg>

        {hoveredCatMonthIdx !== null && visibleCatMonths[hoveredCatMonthIdx] && (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs shadow-2xs">
            <span className="font-bold text-slate-900">
              {visibleCatMonths[hoveredCatMonthIdx].name} ·{" "}
              {visibleCatMonths[hoveredCatMonthIdx].counts.reduce(
                (a, b) => a + b,
                0
              )}{" "}
              HG gesamt
            </span>
            <div className="flex flex-wrap gap-3 font-mono text-[11px]">
              {PRICE_CATEGORIES.map((cat, idx) => (
                <span key={cat.name} style={{ color: cat.color }}>
                  {cat.name}: {visibleCatMonths[hoveredCatMonthIdx].counts[idx]}{" "}
                  <span className="text-slate-400">
                    ({visibleCatMonths[hoveredCatMonthIdx].avgPct[idx]}%)
                  </span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Zentrierte Legend über alle 7 Stufen */}
        <div className="mt-3 flex flex-wrap justify-center gap-3 text-[11px] text-slate-600">
          {PRICE_CATEGORIES.map((c) => (
            <span key={c.name} className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: c.color }}
              />
              {c.name}
            </span>
          ))}
        </div>
      </AnalyticsCard>
    </div>
  );
}
