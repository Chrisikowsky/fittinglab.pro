"use client";

import { useState } from "react";
import { Clock, Ear, Package, Percent } from "lucide-react";
import {
  FILIAL_COLORS,
  SCREEN_LAGER_DATA,
  type FilialFilter,
} from "@/data/akuscope";
import {
  AnalyticsCard,
  DonutChartSvg,
  KpiTopCard,
  ManufacturerLogo,
  SegmentedPillGroup,
  TabHeader,
} from "@/components/akuscope/AkuScopeUiParts";
import { cn } from "@/lib/utils";

export function ScreenLager() {
  const {
    kpisByMode,
    altersVerlauf,
    altersKlassen,
    kategorien,
    markenLager,
  } = SCREEN_LAGER_DATA;

  const [filiale, setFiliale] = useState<FilialFilter>("Alle");
  const [poolMode, setPoolMode] = useState<"all" | "real" | "demo">("all");
  const [ageChartMode, setAgeChartMode] = useState<"verlauf" | "klassen">(
    "verlauf"
  );
  const [selectedAgeFilter, setSelectedAgeFilter] = useState<string>("Alle");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeKpi, setActiveKpi] = useState<string>("lager");
  const [hideCharts, setHideCharts] = useState(false);

  const kpis = kpisByMode[poolMode];
  const selectedCatObj = kategorien.find((k) => k.name === selectedCategory);
  const catScale = selectedCatObj ? selectedCatObj.value / 118 : 1;

  // Area Chart Geometry for Ø Alter Verlauf
  const areaW = 300;
  const areaH = 140;
  const padL = 26;
  const padR = 10;
  const padT = 12;
  const padB = 22;
  const pW = areaW - padL - padR;
  const pH = areaH - padT - padB;
  const maxMonths = 8;

  const xA = (i: number) => padL + (i / (altersVerlauf.length - 1)) * pW;
  const yA = (v: number) => padT + (1 - v / maxMonths) * pH;

  const totalAreaPoints = altersVerlauf
    .map((pt, i) => `${xA(i).toFixed(1)},${yA(pt.gesamt).toFixed(1)}`)
    .join(" ");
  const totalAreaPolygon = `M ${xA(0).toFixed(1)},${yA(0).toFixed(1)} L ${altersVerlauf
    .map((pt, i) => `${xA(i).toFixed(1)},${yA(pt.gesamt).toFixed(1)}`)
    .join(" L ")} L ${xA(altersVerlauf.length - 1).toFixed(1)},${yA(0).toFixed(1)} Z`;

  return (
    <div className="space-y-5">
      <TabHeader
        title="Lagergeräte & Bestandsanalyse"
        subtitle="Echtzeit-Bestand, Altersstruktur, Preisklassen und Herstellerverteilung über alle Filialen."
        right={
          <>
            <SegmentedPillGroup
              value={filiale}
              onChange={setFiliale}
              options={[
                { value: "Alle", label: "Alle" },
                { value: "Nord", label: "Nord", dotColor: "#0C3E5E" },
                { value: "Mitte", label: "Mitte", dotColor: "#A53860" },
                { value: "Süd", label: "Süd", dotColor: "#E48454" },
              ]}
            />
            <SegmentedPillGroup
              variant="dark"
              value={poolMode}
              onChange={setPoolMode}
              options={[
                { value: "all", label: "Alle (Echt & Demo)" },
                { value: "real", label: "Echte Geräte" },
                { value: "demo", label: "Demogeräte" },
              ]}
            />
            <button
              type="button"
              onClick={() => setHideCharts((v) => !v)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              {hideCharts ? "Charts einblenden" : "Charts ausblenden"}
            </button>
          </>
        }
      />

      {/* ZEILE 1: 4 KLICKBARE KPI-CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiTopCard
          title="Hörgeräte Auf Lager"
          value={kpis.aufLager}
          badge="im Schrank"
          badgeTone="petrol"
          active={activeKpi === "lager"}
          onClick={() => setActiveKpi("lager")}
          icon={<Package className="h-4 w-4" />}
          bottomLeft={<span className="text-slate-600">{kpis.aufLagerSub}</span>}
          bottomRight={
            <span className="font-mono font-semibold text-slate-800">
              VK: {kpis.aufLagerVk}
            </span>
          }
        />

        <KpiTopCard
          title="Geräte in Ausprobe"
          value={kpis.inAusprobe}
          badge="aktuell „am Ohr“"
          badgeTone="petrol"
          active={activeKpi === "ausprobe"}
          onClick={() => setActiveKpi("ausprobe")}
          icon={<Ear className="h-4 w-4" />}
          bottomLeft={<span className="text-slate-600">{kpis.ausprobeSub}</span>}
          bottomRight={
            <span className="font-mono font-semibold text-slate-800">
              VK: {kpis.ausprobeVk}
            </span>
          }
        />

        <KpiTopCard
          title="Ø Alter Hörgerätelager"
          value={kpis.avgAlterMonate}
          badge={`(Ø ${kpis.avgAlterTage} Tage)`}
          badgeTone="neutral"
          active={activeKpi === "alter"}
          onClick={() => {
            setActiveKpi("alter");
            setSelectedAgeFilter("> 12 Mon.");
          }}
          icon={<Clock className="h-4 w-4" />}
          bottomLeft={
            <span className="font-medium text-rose-600">
              {kpis.langliegerCount} Geräte &gt; 12 Mon. ({kpis.langliegerQuote}%)
            </span>
          }
          bottomRight={
            <span className="text-[#0788a6] font-medium">Klick = Langlieger</span>
          }
        />

        <KpiTopCard
          title="Sale-Geräte & Aktion"
          value={kpis.saleCount}
          badge="im Abverkauf"
          badgeTone="petrol"
          active={activeKpi === "sale"}
          onClick={() => setActiveKpi("sale")}
          icon={<Percent className="h-4 w-4" />}
          bottomLeft={
            <span className="text-slate-600">
              Davon {kpis.saleKasseCount}× zum Nulltarif (Kasse)
            </span>
          }
          bottomRight={
            <span className="font-semibold text-[#0788a6]">Sale-Ansicht →</span>
          }
        />
      </div>

      {/* ZEILE 2: 3 CROSS-FILTERING CHARTS */}
      {!hideCharts && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Karte Links: Ø Alter Hörgerätelager */}
          <AnalyticsCard className="ring-slate-200/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900">
                  Ø Alter Hörgerätelager
                </h4>
                <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-[10px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setAgeChartMode("verlauf")}
                    className={cn(
                      "rounded-md px-2 py-0.5 cursor-pointer",
                      ageChartMode === "verlauf"
                        ? "bg-[#0788a6] text-white"
                        : "text-slate-600"
                    )}
                  >
                    Verlauf
                  </button>
                  <button
                    type="button"
                    onClick={() => setAgeChartMode("klassen")}
                    className={cn(
                      "rounded-md px-2 py-0.5 cursor-pointer",
                      ageChartMode === "klassen"
                        ? "bg-[#0788a6] text-white"
                        : "text-slate-600"
                    )}
                  >
                    Klassen
                  </button>
                </div>
              </div>

              {ageChartMode === "verlauf" ? (
                <svg viewBox={`0 0 ${areaW} ${areaH}`} className="mt-3 w-full h-auto">
                  <defs>
                    <linearGradient id="petrolArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0788a6" stopOpacity={0.22} />
                      <stop offset="100%" stopColor="#0788a6" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  {[2, 4, 6, 8].map((m) => (
                    <g key={m}>
                      <line
                        x1={padL}
                        y1={yA(m)}
                        x2={areaW - padR}
                        y2={yA(m)}
                        stroke="#e2e8f0"
                        strokeDasharray="2 2"
                      />
                      <text
                        x={padL - 5}
                        y={yA(m) + 3}
                        textAnchor="end"
                        className="fill-slate-400 font-mono text-[8px]"
                      >
                        {m} M
                      </text>
                    </g>
                  ))}

                  <path d={totalAreaPolygon} fill="url(#petrolArea)" />
                  <polyline
                    fill="none"
                    stroke="#0788a6"
                    strokeWidth={2.2}
                    points={totalAreaPoints}
                  />
                  {/* Gestrichelte Filial-Linien */}
                  {(["Nord", "Mitte", "Süd"] as const).map((fn) => (
                    <polyline
                      key={fn}
                      fill="none"
                      stroke={FILIAL_COLORS[fn]}
                      strokeWidth={1.25}
                      strokeDasharray="3 3"
                      points={altersVerlauf
                        .map((pt, i) => `${xA(i).toFixed(1)},${yA(pt[fn]).toFixed(1)}`)
                        .join(" ")}
                    />
                  ))}
                  {altersVerlauf.map((pt, i) => (
                    <g key={pt.name}>
                      <circle
                        cx={xA(i)}
                        cy={yA(pt.gesamt)}
                        r={2}
                        fill="#0788a6"
                      />
                      <text
                        x={xA(i)}
                        y={areaH - 6}
                        textAnchor="middle"
                        className="fill-slate-500 font-mono text-[7.5px]"
                      >
                        {pt.name}
                      </text>
                    </g>
                  ))}
                </svg>
              ) : (
                <div className="mt-4 flex h-36 items-end gap-3 px-2 pt-3">
                  {altersKlassen.map((cls) => (
                    <div
                      key={cls.label}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                    >
                      <span className="font-mono text-[10px] font-bold text-slate-700">
                        {cls.count}
                      </span>
                      <div
                        className="w-full max-w-[34px] rounded-t-md"
                        style={{
                          height: `${Math.round((cls.count / 44) * 78)}%`,
                          backgroundColor: cls.color,
                        }}
                      />
                      <span className="font-mono text-[9px] text-slate-500 text-center">
                        {cls.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3">
              <span className="mb-1.5 block font-mono text-[9.5px] font-semibold text-slate-400 uppercase">
                Liegedauer-Schnellfilter
              </span>
              <div className="flex flex-wrap gap-1">
                <button
                  type="button"
                  onClick={() => setSelectedAgeFilter("Alle")}
                  className={cn(
                    "rounded-md px-2 py-0.5 text-[10px] font-semibold cursor-pointer",
                    selectedAgeFilter === "Alle"
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600"
                  )}
                >
                  Alle ({kpis.aufLager})
                </button>
                {altersKlassen.map((cls) => (
                  <button
                    key={cls.label}
                    type="button"
                    onClick={() => setSelectedAgeFilter(cls.label)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-medium cursor-pointer",
                      selectedAgeFilter === cls.label
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-600"
                    )}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: cls.color }}
                    />
                    {cls.label}
                  </button>
                ))}
              </div>
            </div>
          </AnalyticsCard>

          {/* Karte Mitte: Geräte nach Kategorie */}
          <AnalyticsCard className="ring-slate-200/80 flex flex-col justify-between">
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                Geräte nach Kategorie
              </h4>
              <div className="my-4 flex justify-center">
                <DonutChartSvg
                  size={156}
                  thickness={24}
                  slices={kategorien}
                  centerValue={String(selectedCatObj ? selectedCatObj.value : 118)}
                  centerSub={selectedCatObj ? selectedCatObj.name : "Lager"}
                  selectedName={selectedCategory}
                  onSelect={(n) =>
                    setSelectedCategory((prev) => (prev === n ? null : n))
                  }
                />
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-1">
              {kategorien.map((k) => {
                const active = selectedCategory === k.name;
                return (
                  <button
                    key={k.name}
                    type="button"
                    onClick={() =>
                      setSelectedCategory(active ? null : k.name)
                    }
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-medium cursor-pointer",
                      active
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-600"
                    )}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: k.color }}
                    />
                    {k.name} ({k.value})
                  </button>
                );
              })}
            </div>
          </AnalyticsCard>

          {/* Karte Rechts: Hersteller im Lager */}
          <AnalyticsCard className="ring-slate-200/80">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-slate-900">
                Hersteller im Lager
              </h4>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
                {selectedCategory || "Alle Kategorien"}
              </span>
            </div>

            <div className="mt-5 space-y-3.5">
              {markenLager.map((m) => {
                const val = Math.max(1, Math.round(m.value * catScale));
                const maxVal = Math.max(
                  1,
                  Math.round(markenLager[0].value * catScale)
                );
                const pct = Math.round((val / 118) * 100);
                return (
                  <div
                    key={m.name}
                    className="grid grid-cols-12 items-center gap-2"
                  >
                    <div className="col-span-4 flex justify-end pr-1">
                      <ManufacturerLogo brand={m.name} className="w-11" />
                    </div>
                    <div className="col-span-5 h-5 rounded-r-md bg-slate-100">
                      <div
                        className="h-full rounded-r-md bg-[#0788a6] transition-all duration-300"
                        style={{
                          width: `${Math.round((val / maxVal) * 100)}%`,
                        }}
                      />
                    </div>
                    <div className="col-span-3 text-right font-mono text-[11px] font-semibold text-slate-700">
                      {val} ({pct}%)
                    </div>
                  </div>
                );
              })}
            </div>
          </AnalyticsCard>
        </div>
      )}
    </div>
  );
}
