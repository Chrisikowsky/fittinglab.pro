"use client";

import { useState } from "react";
import { ArrowLeftRight, Ear, Euro, Percent } from "lucide-react";
import {
  FILIAL_COLORS,
  SCREEN_MITARBEITER_DATA,
  type FilialFilter,
} from "@/data/akuscope";
import {
  AnalyticsCard,
  DonutChartSvg,
  KpiTopCard,
  SegmentedPillGroup,
  UserAvatar,
} from "@/components/akuscope/AkuScopeUiParts";
import { cn } from "@/lib/utils";

export function ScreenMitarbeiter() {
  const { teamKpis, ranking } = SCREEN_MITARBEITER_DATA;

  const [filiale, setFiliale] = useState<FilialFilter>("Alle");
  const [metric, setMetric] = useState<"umsatz" | "geraete" | "vorgaenge">(
    "umsatz"
  );
  const [anpassungVorrang, setAnpassungVorrang] = useState(true);
  const [barMode, setBarMode] = useState<"filiale" | "ci">("filiale");
  const [hoveredEmp, setHoveredEmp] = useState<string | null>(null);
  const [effMode, setEffMode] = useState<"sales" | "all" | "abort">("sales");

  const hoveredObj = ranking.find((r) => r.name === hoveredEmp);

  const getMetricValue = (emp: (typeof ranking)[number]) => {
    if (metric === "umsatz") {
      return anpassungVorrang ? emp.umsatz : emp.invoiceUmsatz;
    }
    if (metric === "geraete") return emp.geraete;
    return emp.vorgaenge;
  };

  const maxMetricVal = Math.max(...ranking.map(getMetricValue), 1);

  return (
    <div className="space-y-5">
      {/* 1. STEUERLEISTE OBEN */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <SegmentedPillGroup
            value={filiale}
            onChange={setFiliale}
            options={[
              { value: "Alle", label: "Alle Filialen" },
              { value: "Nord", label: "Nord", dotColor: "#0C3E5E" },
              { value: "Mitte", label: "Mitte", dotColor: "#A53860" },
              { value: "Süd", label: "Süd", dotColor: "#E48454" },
            ]}
          />
          <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs">
            Jahr 2026 (Aktuell · YTD)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SegmentedPillGroup
            variant="dark"
            value={metric}
            onChange={setMetric}
            options={[
              { value: "umsatz", label: "Netto-Umsatz" },
              { value: "geraete", label: "Verkaufte Hörgeräte" },
              { value: "vorgaenge", label: "Erstellte Vorgänge" },
            ]}
          />

          <button
            type="button"
            onClick={() => setAnpassungVorrang((v) => !v)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[11px] font-semibold transition cursor-pointer",
              anpassungVorrang
                ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            )}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            <span>
              {anpassungVorrang
                ? "Anpassung hat Vorrang"
                : "Nach Rechnungs-Kürzel"}
            </span>
          </button>

          <SegmentedPillGroup
            value={barMode}
            onChange={setBarMode}
            options={[
              { value: "filiale", label: "Nach Filiale" },
              { value: "ci", label: "Einzelfarbe (CI)" },
            ]}
          />
        </div>
      </div>

      {/* 2. 4 TEAM-KPI-CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiTopCard
          title="Team-Umsatz (2026 YTD)"
          value={teamKpis.teamUmsatz}
          icon={<Euro className="h-4 w-4" />}
          bottomLeft={
            <span className="text-slate-600">
              Ø {teamKpis.avgJeMitarbeiter} je Mitarbeiter ({teamKpis.aktiveAnzahl} aktiv)
            </span>
          }
        />

        <KpiTopCard
          title="Anpassungs-Abgleich (Vorrang)"
          value={anpassungVorrang ? teamKpis.anpassungsAbgleich : "0 €"}
          badge={anpassungVorrang ? "Aktiv" : "Aus"}
          badgeTone={anpassungVorrang ? "emerald" : "neutral"}
          icon={<ArrowLeftRight className="h-4 w-4" />}
          bottomLeft={
            <span className="text-slate-600">
              Aus {teamKpis.reassignedCount} fremdfakturierten Rechnungen dem Anpasser zugeordnet
            </span>
          }
        />

        <KpiTopCard
          title="Verkaufte Hörgeräte"
          value={teamKpis.verkaufteGeraete}
          icon={<Ear className="h-4 w-4" />}
          bottomLeft={
            <span className="text-slate-600">
              {teamKpis.vorgaengeCount} erstellte Vorgänge im Zeitraum
            </span>
          }
        />

        <KpiTopCard
          title="Ø Abschlussquote (Team)"
          value={teamKpis.teamQuote}
          icon={<Percent className="h-4 w-4" />}
          bottomLeft={
            <span className="text-slate-600">
              Erfolg vs. Abbruch (± 90 Tage Hörsystem-Abgleich)
            </span>
          }
        />
      </div>

      {/* 3. HAUPT-CARD: MITARBEITER-AUSWERTUNG MIT DOPPELBALKEN */}
      <AnalyticsCard className="p-0 overflow-hidden ring-slate-200/80">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-4">
          <h4 className="text-sm font-bold text-slate-900">
            Mitarbeiter-Auswertung (
            {metric === "umsatz"
              ? "Netto-Umsatz"
              : metric === "geraete"
              ? "Verkaufte Hörgeräte"
              : "Erstellte Vorgänge"}
            )
          </h4>
          <div className="flex items-center gap-3 text-[11px] text-slate-600">
            {(["Nord", "Mitte", "Süd"] as const).map((fn) => (
              <span key={fn} className="inline-flex items-center gap-1">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: FILIAL_COLORS[fn] }}
                />
                {fn}
              </span>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {ranking.map((emp) => {
            const val = getMetricValue(emp);
            const mainPct = Math.round((val / maxMetricVal) * 100);
            const prevScaled =
              metric === "umsatz"
                ? emp.prevUmsatz
                : Math.round(val * 0.88);
            const prevPct = Math.round((prevScaled / maxMetricVal) * 100);

            const filialEntries = Object.entries(emp.byFiliale) as [
              "Nord" | "Mitte" | "Süd",
              number
            ][];

            return (
              <div
                key={emp.code}
                className="grid grid-cols-1 items-center gap-4 px-5 py-4 lg:grid-cols-12"
              >
                {/* Links (4 cols): Rang + Avatar + Stats + Vorrang Chip */}
                <div className="flex items-start gap-3 lg:col-span-4">
                  <span
                    className={cn(
                      "mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold",
                      emp.rank === 1
                        ? "bg-[#0788a6] text-white"
                        : "bg-slate-100 text-slate-600"
                    )}
                  >
                    {emp.rank}
                  </span>

                  <UserAvatar initials={emp.code} color={emp.color} />

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-bold text-slate-900">
                        {emp.name}
                      </span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600">
                        {emp.code}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {emp.geraete} HG · {emp.vorgaenge} Vorgänge · {emp.quote}% Quote
                    </p>
                    {anpassungVorrang && emp.reassignedCount > 0 && (
                      <span className="mt-1 inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                        ⇄ {emp.reassignedCount}× Anpassungs-Vorrang
                      </span>
                    )}
                  </div>
                </div>

                {/* Mitte (5 cols): Doppel-Balken (Vorjahres-Schatten + Filialsegmente) */}
                <div className="space-y-1.5 lg:col-span-5">
                  <div className="relative h-6 w-full rounded-r-lg bg-slate-50">
                    {/* Vorjahres-Schattenbalken */}
                    {prevPct > 0 && (
                      <div
                        className="absolute bottom-0 left-0 h-2 rounded-r bg-slate-200/80"
                        style={{ width: `${prevPct}%` }}
                        title="Vorjahr (YTD)"
                      />
                    )}
                    {/* Hauptbalken (nach Filiale segmentiert oder Einzelfarbe) */}
                    <div
                      className="relative flex h-5 overflow-hidden rounded-r-lg transition-all duration-300"
                      style={{ width: `${mainPct}%` }}
                    >
                      {barMode === "ci" ? (
                        <div className="h-full w-full bg-[#0788a6]" />
                      ) : (
                        filialEntries.map(([fn, amount]) => {
                          const share = (amount / emp.umsatz) * 100;
                          return (
                            <div
                              key={fn}
                              style={{
                                width: `${share}%`,
                                backgroundColor: FILIAL_COLORS[fn],
                              }}
                              className="h-full"
                            />
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>

                {/* Rechts (3 cols): Euro-Wert + Ø/HG + Delta */}
                <div className="flex items-center justify-between gap-2 lg:col-span-3 lg:justify-end">
                  <div className="text-left lg:text-right">
                    <div className="flex items-center gap-2 lg:justify-end">
                      <span className="font-mono text-sm font-bold text-slate-900">
                        {metric === "umsatz"
                          ? `${val.toLocaleString("de-DE")} €`
                          : `${val}`}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 font-mono text-[10px] font-bold",
                          emp.deltaPct === "NEU"
                            ? "bg-violet-100 text-violet-700"
                            : emp.deltaPositive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                        )}
                      >
                        {emp.deltaPct}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[10px] text-slate-500">
                      Ø {emp.avgPerDevice.toLocaleString("de-DE")} € / HG ·{" "}
                      {emp.deltaAbs} vs. VJ YTD
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AnalyticsCard>

      {/* 4. UNTERE ANALYSEN: TEAM-DONUT + ANPASSUNGS-EFFIZIENZ */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Links (5 cols): Team-Verteilung als Tortendiagramm */}
        <AnalyticsCard className="ring-slate-200/80 lg:col-span-5">
          <h4 className="text-sm font-bold text-slate-900">
            Team-Verteilung als Tortendiagramm
          </h4>

          <div className="my-5 flex justify-center">
            <DonutChartSvg
              size={196}
              thickness={30}
              slices={ranking.map((r) => ({
                name: r.name,
                value: r.umsatz,
                color: r.color,
              }))}
              centerTitle={hoveredObj ? hoveredObj.name : "Gesamt"}
              centerValue={
                hoveredObj
                  ? `${hoveredObj.umsatz.toLocaleString("de-DE")} €`
                  : teamKpis.teamUmsatz
              }
              centerSub={hoveredObj ? hoveredObj.sharePct : "5 Mitarbeiter"}
              selectedName={hoveredEmp}
              onHover={setHoveredEmp}
            />
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {ranking.map((r) => (
              <div
                key={r.code}
                onMouseEnter={() => setHoveredEmp(r.name)}
                onMouseLeave={() => setHoveredEmp(null)}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-2.5 py-2 text-xs transition cursor-pointer",
                  hoveredEmp === r.name
                    ? "border-[#0788a6] bg-teal-50/40"
                    : "border-slate-100 bg-white"
                )}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: r.color }}
                  />
                  <UserAvatar initials={r.code} color={r.color} size="sm" />
                  <span className="truncate font-semibold text-slate-800">
                    {r.name.split(" ")[0]}
                  </span>
                </div>
                <span
                  style={{
                    backgroundColor: `${r.color}18`,
                    color: r.color,
                  }}
                  className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold"
                >
                  {r.sharePct}
                </span>
              </div>
            ))}
          </div>
        </AnalyticsCard>

        {/* Rechts (7 cols): Anpassungs-Effizienz (Doppelbalken + Team-Ø Linie) */}
        <AnalyticsCard className="ring-slate-200/80 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-slate-900">
              Anpassungs-Effizienz: Ø Dauer in Tagen &amp; Ø Termine bis zum Abschluss
            </h4>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <SegmentedPillGroup
              value={effMode}
              onChange={setEffMode}
              options={[
                { value: "sales", label: "Erfolgreiche Verkäufe" },
                { value: "all", label: "Alle Abschlüsse" },
                { value: "abort", label: "Nur Abbrüche" },
              ]}
            />
            <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
                Team-Ø Dauer: {teamKpis.teamAvgDays} Tage
              </span>
              <span className="rounded-lg bg-amber-50 px-2.5 py-1 font-semibold text-amber-800">
                Team-Ø Termine: {teamKpis.teamAvgAppts} Termine
              </span>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {ranking.map((emp) => {
              const offset = effMode === "sales" ? 0 : effMode === "all" ? 2.1 : 6.4;
              const days = Number((emp.avgDays + offset).toFixed(1));
              const appts = Number((emp.avgAppts + offset * 0.15).toFixed(1));

              const dayPct = Math.min(100, Math.round((days / 45) * 100));
              const teamDayPct = Math.round((teamKpis.teamAvgDays / 45) * 100);

              const apptPct = Math.min(100, Math.round((appts / 6.5) * 100));
              const teamApptPct = Math.round(
                (teamKpis.teamAvgAppts / 6.5) * 100
              );

              return (
                <div key={emp.code} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">
                      {emp.name} ({emp.code})
                    </span>
                    <div className="flex items-center gap-2 font-mono text-[10px]">
                      <span className="text-[#0788a6] font-bold">
                        {days.toString().replace(".", ",")} Tage{" "}
                        {days <= teamKpis.teamAvgDays ? "[≤ Ø]" : ""}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="text-amber-700 font-bold">
                        {appts.toString().replace(".", ",")} Termine [alle{" "}
                        {emp.daysPerAppt} T]
                      </span>
                    </div>
                  </div>

                  {/* Balken 1: Ø Tage */}
                  <div className="relative h-2.5 w-full rounded bg-slate-100">
                    <div
                      className="h-full rounded bg-[#0788a6]"
                      style={{ width: `${dayPct}%` }}
                    />
                    <span
                      className="absolute -top-0.5 -bottom-0.5 w-0.5 bg-slate-900/40"
                      style={{ left: `${teamDayPct}%` }}
                      title="Team-Ø Dauer"
                    />
                  </div>

                  {/* Balken 2: Ø Termine */}
                  <div className="relative h-2.5 w-full rounded bg-slate-100">
                    <div
                      className="h-full rounded bg-amber-500"
                      style={{ width: `${apptPct}%` }}
                    />
                    <span
                      className="absolute -top-0.5 -bottom-0.5 w-0.5 bg-slate-900/40"
                      style={{ left: `${teamApptPct}%` }}
                      title="Team-Ø Termine"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </AnalyticsCard>
      </div>
    </div>
  );
}
