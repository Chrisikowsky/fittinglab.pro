"use client";

import { useState } from "react";
import { Clock, Ear, UserCheck, Users } from "lucide-react";
import {
  SCREEN_KUNDEN_DATA,
  type FilialFilter,
} from "@/data/akuscope";
import {
  AnalyticsCard,
  KpiTopCard,
  ManufacturerLogo,
  SegmentedPillGroup,
  TabHeader,
} from "@/components/akuscope/AkuScopeUiParts";
import { cn } from "@/lib/utils";

export function ScreenKunden() {
  const {
    kpis,
    geraetealter,
    markenBestand,
    stammdatenQualitaet,
    topKrankenkassen,
  } = SCREEN_KUNDEN_DATA;

  const [filiale, setFiliale] = useState<FilialFilter>("Alle");
  const [viewMode, setViewMode] = useState<"akten" | "karte">("akten");
  const [activeKpi, setActiveKpi] = useState<string>("stamm");
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedKasse, setSelectedKasse] = useState<string | null>(null);
  const [hideCharts, setHideCharts] = useState(false);

  const maxAgeCount = Math.max(...geraetealter.map((b) => b.count));

  return (
    <div className="space-y-5">
      <TabHeader
        title="Kunden & Bestandsübersicht"
        subtitle="360°-Kundenverzeichnis, Versorgungsstatus, Hörsystem-Bestand und Kundenakte über alle Filialen."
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
              value={viewMode}
              onChange={setViewMode}
              options={[
                { value: "akten", label: "Übersicht & Akten" },
                { value: "karte", label: "Karte & Demografie" },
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
          title="Kundenstamm"
          value={kpis.kundenstamm}
          active={activeKpi === "stamm"}
          onClick={() => setActiveKpi("stamm")}
          icon={<Users className="h-4 w-4" />}
          bottomLeft={
            <span className="font-medium text-emerald-600">
              +{kpis.neukundenYtd} Neukunden (2026)
            </span>
          }
          bottomRight={
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
              🎂 {kpis.geburtstage14d} Geb. (14 T.)
            </span>
          }
        />

        <KpiTopCard
          title="Hörsystem-Träger"
          value={kpis.hgTraeger}
          badge={`${kpis.hgQuote}% vom Stamm`}
          badgeTone="emerald"
          active={activeKpi === "hg"}
          onClick={() => setActiveKpi("hg")}
          icon={<Ear className="h-4 w-4" />}
          bottomLeft={
            <span className="text-slate-600">{kpis.binauralQuote}% Binaural</span>
          }
          bottomRight={
            <span className="font-medium text-[#0788a6]">
              ⚡ {kpis.akkuQuote}% Akku-Anteil
            </span>
          }
        />

        <KpiTopCard
          title="Träger ohne Besuch (> 12 M.)"
          value={kpis.ohneBesuch12m}
          badge={`ohne Folgetermin (${kpis.ohneBesuch12mQuote}%)`}
          badgeTone="neutral"
          active={activeKpi === "besuch"}
          onClick={() => setActiveKpi("besuch")}
          icon={<Clock className="h-4 w-4" />}
          bottomLeft={
            <span className="font-medium text-amber-600">
              +{kpis.ohneBesuch6To12m} seit 6–12 Mon.
            </span>
          }
          bottomRight={
            <span className="font-medium text-emerald-600">
              {kpis.betreut12mQuote}% im letzten Jahr da
            </span>
          }
        />

        <KpiTopCard
          title="Hörtest / Ohne HG"
          value={kpis.hoertestOhneHg}
          badge="Interessenten"
          badgeTone="petrol"
          active={activeKpi === "interessenten"}
          onClick={() => setActiveKpi("interessenten")}
          icon={<UserCheck className="h-4 w-4" />}
          bottomLeft={
            <span className="text-slate-600">
              Ø Umsatz / HG-Kunde:{" "}
              <strong className="text-slate-900">{kpis.avgUmsatzHg}</strong>
            </span>
          }
        />
      </div>

      {/* ZEILE 2: 3ER-ANALYSE-GRID */}
      {!hideCharts && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Karte 1: Gerätealter im Kundenbestand */}
          <AnalyticsCard className="ring-slate-200/80">
            <h4 className="text-sm font-bold text-slate-900">
              Gerätealter im Kundenbestand
            </h4>
            <p className="mt-0.5 text-xs text-slate-500">
              Wann werden Bestandsgeräte reif für eine Folgeversorgung?
            </p>

            <div className="mt-5 flex h-44 items-end gap-3 px-2 pt-4">
              {geraetealter.map((b) => {
                const hPct = Math.round((b.count / maxAgeCount) * 100);
                return (
                  <div
                    key={b.bucket}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                  >
                    <span className="font-mono text-[10px] font-bold text-slate-700">
                      {b.count}
                    </span>
                    <div
                      className="w-full max-w-[38px] rounded-t-md transition-all"
                      style={{
                        height: `${Math.max(14, hPct * 0.78)}%`,
                        backgroundColor: b.color,
                      }}
                    />
                    <span className="font-mono text-[10px] font-medium text-slate-500">
                      {b.bucket}
                    </span>
                  </div>
                );
              })}
            </div>
          </AnalyticsCard>

          {/* Karte 2: Getragene Marken im Bestand */}
          <AnalyticsCard className="ring-slate-200/80">
            <h4 className="text-sm font-bold text-slate-900">
              Getragene Marken im Bestand
            </h4>
            <p className="mt-0.5 text-xs text-slate-500">
              Klick auf einen Hersteller filtert das Verzeichnis.
            </p>

            <div className="mt-4 space-y-3">
              {markenBestand.map((row) => {
                const active = selectedBrand === row.brand;
                return (
                  <button
                    key={row.brand}
                    type="button"
                    onClick={() =>
                      setSelectedBrand(active ? null : row.brand)
                    }
                    className={cn(
                      "block w-full rounded-lg p-1.5 text-left transition cursor-pointer",
                      active
                        ? "bg-teal-50/70 ring-1 ring-[#0788a6]"
                        : "hover:bg-slate-50"
                    )}
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <ManufacturerLogo brand={row.brand} className="w-11" />
                        <span className="text-xs font-semibold text-slate-800">
                          {row.brand}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-slate-700">
                        {row.count} ({row.share}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0788a6] to-[#0b6872]"
                        style={{ width: `${row.share * 2.5}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </AnalyticsCard>

          {/* Karte 3: Stammdaten-Qualität & Kanäle */}
          <AnalyticsCard className="ring-slate-200/80 flex flex-col justify-between">
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                Stammdaten-Qualität &amp; Kanäle
              </h4>
              <div className="mt-4 space-y-3">
                {stammdatenQualitaet.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">{item.label}</span>
                      <span className="font-mono font-bold text-slate-900">
                        {item.pct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={cn("h-full rounded-full", item.barClass)}
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-3.5">
              <p className="mb-2 font-mono text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                TOP KRANKENKASSEN
              </p>
              <div className="flex flex-wrap gap-1.5">
                {topKrankenkassen.map((k) => {
                  const active = selectedKasse === k.name;
                  return (
                    <button
                      key={k.name}
                      type="button"
                      onClick={() =>
                        setSelectedKasse(active ? null : k.name)
                      }
                      className={cn(
                        "rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold transition cursor-pointer",
                        active
                          ? "border-[#0788a6] bg-[#0788a6] text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      )}
                    >
                      {k.name} ({k.count})
                    </button>
                  );
                })}
              </div>
            </div>
          </AnalyticsCard>
        </div>
      )}
    </div>
  );
}
