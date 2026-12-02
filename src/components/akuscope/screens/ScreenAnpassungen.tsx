"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Check,
  MessageSquare,
  Search,
  Star,
  X,
} from "lucide-react";
import {
  PRICE_CATEGORIES,
  SAMPLE_SMS_FEEDBACK,
  SCREEN_ANPASSUNGEN_ROWS,
  type AnpassungRow,
  type FilialFilter,
} from "@/data/akuscope";
import {
  FilialeBadge,
  KasseBadge,
  SegmentedPillGroup,
  TabHeader,
} from "@/components/akuscope/AkuScopeUiParts";
import { cn } from "@/lib/utils";

function AudiogramWidget({ row }: { row: AnpassungRow }) {
  const { frequencies, rightAir, leftAir, rightBone, leftBone } =
    row.audiogramm;
  const width = 420;
  const height = 220;
  const padL = 32;
  const padR = 12;
  const padT = 16;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const xPos = (idx: number) => padL + (idx / (frequencies.length - 1)) * plotW;
  const yPos = (db: number) => padT + ((db + 10) / 130) * plotH;

  const linePts = (vals: (number | null)[]) =>
    vals
      .map((v, i) => (v === null ? null : `${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`))
      .filter(Boolean)
      .join(" ");

  const areaPts = (vals: number[]) =>
    `${xPos(0).toFixed(1)},${yPos(0).toFixed(1)} ${vals
      .map((v, i) => `${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`)
      .join(" ")} ${xPos(vals.length - 1).toFixed(1)},${yPos(0).toFixed(1)}`;

  const yTicks = [-10, 0, 20, 40, 60, 80, 100, 120];

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-bold text-slate-900">Audiogramm</span>
        <span className="font-mono text-[10px] text-slate-400">
          Hz / dB HL
        </span>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        {yTicks.map((db) => (
          <g key={db}>
            <line
              x1={padL}
              y1={yPos(db)}
              x2={width - padR}
              y2={yPos(db)}
              stroke={db === 0 ? "#94a3b8" : "#e2e8f0"}
              strokeWidth={db === 0 ? 1.2 : 0.75}
            />
            <text
              x={padL - 5}
              y={yPos(db) + 3}
              textAnchor="end"
              className="fill-slate-400 font-mono text-[8.5px]"
            >
              {db}
            </text>
          </g>
        ))}

        {frequencies.map((freq, idx) => (
          <g key={freq}>
            <line
              x1={xPos(idx)}
              y1={padT}
              x2={xPos(idx)}
              y2={height - padB}
              stroke="#e2e8f0"
              strokeWidth={0.75}
            />
            <text
              x={xPos(idx)}
              y={height - 8}
              textAnchor="middle"
              className="fill-slate-500 font-mono text-[8.5px]"
            >
              {freq >= 1000 ? `${freq / 1000}k` : freq}
            </text>
          </g>
        ))}

        <polygon points={areaPts(rightAir)} fill="#ef4444" fillOpacity={0.08} />
        <polygon points={areaPts(leftAir)} fill="#3b82f6" fillOpacity={0.08} />

        <polyline
          fill="none"
          stroke="#ef4444"
          strokeWidth={1.5}
          strokeDasharray="4 4"
          points={linePts(rightBone)}
        />
        <polyline
          fill="none"
          stroke="#3b82f6"
          strokeWidth={1.5}
          strokeDasharray="4 4"
          points={linePts(leftBone)}
        />
        <polyline
          fill="none"
          stroke="#ef4444"
          strokeWidth={2}
          points={linePts(rightAir)}
        />
        <polyline
          fill="none"
          stroke="#3b82f6"
          strokeWidth={2}
          points={linePts(leftAir)}
        />

        {rightBone.map((v, i) =>
          v === null ? null : (
            <text
              key={`rb-${i}`}
              x={xPos(i) - 5}
              y={yPos(v) + 3.5}
              textAnchor="middle"
              className="fill-[#ef4444] text-[9.5px] font-bold"
            >
              &lt;
            </text>
          )
        )}
        {leftBone.map((v, i) =>
          v === null ? null : (
            <text
              key={`lb-${i}`}
              x={xPos(i) + 5}
              y={yPos(v) + 3.5}
              textAnchor="middle"
              className="fill-[#3b82f6] text-[9.5px] font-bold"
            >
              &gt;
            </text>
          )
        )}

        {rightAir.map((v, i) => (
          <circle
            key={`ra-${i}`}
            cx={xPos(i)}
            cy={yPos(v)}
            r={3.5}
            fill="#ffffff"
            stroke="#ef4444"
            strokeWidth={2}
          />
        ))}
        {leftAir.map((v, i) => {
          const cx = xPos(i);
          const cy = yPos(v);
          return (
            <g
              key={`la-${i}`}
              stroke="#3b82f6"
              strokeWidth={2}
              strokeLinecap="round"
            >
              <line x1={cx - 3.2} y1={cy - 3.2} x2={cx + 3.2} y2={cy + 3.2} />
              <line x1={cx + 3.2} y1={cy - 3.2} x2={cx - 3.2} y2={cy + 3.2} />
            </g>
          );
        })}
      </svg>

      <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
        <span className="text-[#ef4444] font-medium">○ Rechts (LL / &lt; KL)</span>
        <span className="text-[#3b82f6] font-medium">✕ Links (LL / &gt; KL)</span>
      </div>
    </div>
  );
}

function computeQualityScore(motivation: number, speechPct: number, handling: number) {
  const mNorm = ((motivation - 1) / 3) * 10;
  const sNorm = ((speechPct - 40) / 60) * 10;
  const hNorm = (handling / 3) * 10;
  return Number((0.45 * mNorm + 0.35 * sNorm + 0.2 * hNorm).toFixed(1));
}

function getScoreBadgeClass(score: number) {
  if (score <= 3.5) return "bg-rose-100 text-rose-700";
  if (score <= 6.5) return "bg-amber-100 text-amber-700";
  if (score <= 8.5) return "bg-lime-100 text-lime-700";
  return "bg-emerald-100 text-emerald-700";
}

export function ScreenAnpassungen() {
  const [filialeFilter, setFilialeFilter] = useState<FilialFilter>("Alle");
  const [search, setSearch] = useState("");
  const [employeeFilter, setEmployeeFilter] = useState("Alle");
  const [statusFilter, setStatusFilter] = useState("Alle");
  const [expandedId, setExpandedId] = useState<string | null>("bergmann");
  const [showLookalike, setShowLookalike] = useState(false);

  // Interaktiver State pro Zeile für Beratung & Preiskategorie
  const [rowStates, setRowStates] = useState(() =>
    Object.fromEntries(
      SCREEN_ANPASSUNGEN_ROWS.map((r) => [
        r.id,
        {
          motivation: r.motivation,
          speechPct: r.speechPct,
          handling: r.handling,
          preiskategorie: r.preiskategorie,
          isPrivate: r.kasse === "Privat",
          prognose: r.prognose,
        },
      ])
    )
  );

  const filteredRows = SCREEN_ANPASSUNGEN_ROWS.filter((r) => {
    if (filialeFilter !== "Alle" && r.filiale !== filialeFilter) return false;
    if (employeeFilter !== "Alle" && r.mitarbeiter !== employeeFilter)
      return false;
    if (statusFilter !== "Alle" && r.status !== statusFilter) return false;
    if (
      search.trim() &&
      !`${r.kunde} ${r.geraetRechts} ${r.filiale}`
        .toLowerCase()
        .includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const filteredBadgeCount =
    filialeFilter === "Alle" && !search.trim() && employeeFilter === "Alle" && statusFilter === "Alle"
      ? 18
      : filteredRows.length * 6;

  return (
    <div className="space-y-5">
      <TabHeader
        title="Aktuelle Vorgänge"
        subtitle="Kundenübersicht, Vorgangsarten und jeweiliger Bearbeitungsstatus."
        right={
          <SegmentedPillGroup
            value={filialeFilter}
            onChange={setFilialeFilter}
            options={[
              { value: "Alle", label: "Alle Filialen" },
              { value: "Nord", label: "Nord", dotColor: "#0C3E5E" },
              { value: "Mitte", label: "Mitte", dotColor: "#A53860" },
              { value: "Süd", label: "Süd", dotColor: "#E48454" },
            ]}
          />
        }
      />

      {/* Lookalike Mobile Feedback Overlay Drawer */}
      {showLookalike && (
        <div className="rounded-2xl border border-teal-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-[#0788a6]" />
              <span className="text-xs font-bold text-slate-900">
                CustomerFeedbackLookalikePage (?f={SAMPLE_SMS_FEEDBACK.schluessel})
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowLookalike(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid items-center gap-4 md:grid-cols-12">
            <div className="space-y-2 md:col-span-5">
              <span className="inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-[10px] font-semibold text-[#0788a6]">
                Endkunden-Ansicht im Praxis-Co-Branding
              </span>
              <p className="text-sm font-bold text-slate-900">
                {SAMPLE_SMS_FEEDBACK.kunde} · {SAMPLE_SMS_FEEDBACK.geraetSnapshot}
              </p>
              <p className="text-xs text-slate-600 italic">
                „{SAMPLE_SMS_FEEDBACK.kommentar}“
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 md:col-span-7">
              <div className="rounded-xl bg-slate-50 p-3 text-xs">
                <span className="block text-[10px] text-slate-500">
                  Hören &amp; Verstehen
                </span>
                <span className="font-mono font-bold text-slate-900">
                  ★★★★★ (5/5)
                </span>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 text-xs">
                <span className="block text-[10px] text-slate-500">
                  Tragekomfort
                </span>
                <span className="font-mono font-bold text-slate-900">
                  ★★★★☆ (4/5)
                </span>
              </div>
              <div className="col-span-2 flex flex-wrap gap-1.5">
                {SAMPLE_SMS_FEEDBACK.tags.map((t) => (
                  <span
                    key={t}
                    className={cn(
                      "rounded-md border px-2 py-0.5 text-[10px] font-medium",
                      t.includes("Rückruf")
                        ? "border-rose-200 bg-rose-50 text-rose-700"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    )}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Haupt-Card Toolbar + 13-Spalten-Tabelle */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70">
        {/* Card Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
              <span>Gefilterte Anpassungen:</span>
              <span className="text-base font-bold text-[#0788a6] tabular-nums">
                {filteredBadgeCount}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowLookalike((v) => !v)}
              className="rounded-xl border border-teal-200/90 bg-teal-50 px-3 py-2 text-xs font-semibold text-[#0788a6] transition hover:bg-teal-100/70 cursor-pointer"
            >
              Feedback-Seite (Lookalike)
            </button>

            <button
              type="button"
              onClick={() => setShowLookalike((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
            >
              <span>Feedbacks</span>
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0788a6] text-[11px] font-bold text-white">
                2
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Name, Gerät, Ort..."
                className="w-40 rounded-lg border border-slate-200 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-700 placeholder:text-slate-400 focus:border-[#0788a6] focus:outline-none"
              />
            </div>

            <select
              value={employeeFilter}
              onChange={(e) => setEmployeeFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-[#0788a6] focus:outline-none"
            >
              <option value="Alle">Alle Mitarbeiter</option>
              <option value="MK">MK</option>
              <option value="SL">SL</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-[#0788a6] focus:outline-none"
            >
              <option value="Alle">Alle Status</option>
              <option value="Offen">Offen</option>
              <option value="Abgeschlossen">Abgeschlossen</option>
            </select>
          </div>
        </div>

        {/* 13-Spalten-Tabelle */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-max border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold text-slate-500">
                <th className="w-8 px-2 py-2.5" />
                <th className="px-2 py-2.5">Kunde</th>
                <th className="px-2 py-2.5">Vorgangsart</th>
                <th className="px-2 py-2.5">Nächster Termin</th>
                <th className="px-2 py-2.5">Status</th>
                <th className="px-2 py-2.5">Filiale</th>
                <th className="px-2 py-2.5">Mitarbeiter</th>
                <th className="px-2 py-2.5">Abschluss</th>
                <th className="px-2 py-2.5 text-center">Score</th>
                <th className="px-2 py-2.5">Versicherung</th>
                <th className="px-2 py-2.5">Beginn</th>
                <th className="px-2 py-2.5">Dauer</th>
                <th className="px-2 py-2.5">Abschluss</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRows.map((row) => {
                const isExpanded = expandedId === row.id;
                const st = rowStates[row.id];
                const liveScore = computeQualityScore(
                  st.motivation,
                  st.speechPct,
                  st.handling
                );
                const catObj =
                  PRICE_CATEGORIES.find((c) => c.name === st.preiskategorie) ??
                  PRICE_CATEGORIES[4];
                const gkvPart = st.isPrivate ? 0 : 1370;
                const eigenPart = Math.max(0, catObj.gesamt - gkvPart);

                return (
                  <FragmentRow
                    key={row.id}
                    row={row}
                    isExpanded={isExpanded}
                    liveScore={liveScore}
                    st={st}
                    catObj={catObj}
                    gkvPart={gkvPart}
                    eigenPart={eigenPart}
                    onToggleExpand={() =>
                      setExpandedId(isExpanded ? null : row.id)
                    }
                    onOpenSms={() => setShowLookalike(true)}
                    onUpdateState={(patch) =>
                      setRowStates((prev) => ({
                        ...prev,
                        [row.id]: { ...prev[row.id], ...patch },
                      }))
                    }
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function FragmentRow({
  row,
  isExpanded,
  liveScore,
  st,
  catObj,
  gkvPart,
  eigenPart,
  onToggleExpand,
  onOpenSms,
  onUpdateState,
}: {
  row: AnpassungRow;
  isExpanded: boolean;
  liveScore: number;
  st: {
    motivation: number;
    speechPct: number;
    handling: number;
    preiskategorie: string;
    isPrivate: boolean;
    prognose: string;
  };
  catObj: (typeof PRICE_CATEGORIES)[number];
  gkvPart: number;
  eigenPart: number;
  onToggleExpand: () => void;
  onOpenSms: () => void;
  onUpdateState: (
    patch: Partial<{
      motivation: number;
      speechPct: number;
      handling: number;
      preiskategorie: string;
      isPrivate: boolean;
      prognose: string;
    }>
  ) => void;
}) {
  const motivationLabels = [
    "Niedrig",
    "Mittel",
    "Deutlich",
    "Sehr hoch",
  ];
  const handlingLabels = ["Schwierig", "Eingeschränkt", "Okay", "Gut"];

  return (
    <>
      <tr
        onClick={onToggleExpand}
        className={cn(
          "cursor-pointer transition-colors",
          isExpanded ? "bg-indigo-50/50" : "hover:bg-slate-50"
        )}
      >
        <td className="px-2 py-2.5 text-slate-400">
          {isExpanded ? (
            <ChevronDown className="h-4 w-4 text-[#0788a6]" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </td>

        {/* Kunde + Sterne + [SMS] */}
        <td className="px-2 py-2.5">
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="font-bold text-slate-900">{row.kunde}</span>
            {row.scoreStars && (
              <span className="inline-flex items-center gap-0.5 rounded bg-amber-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700">
                <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                {row.scoreStars} · {row.feedbackCount}
              </span>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenSms();
              }}
              className="rounded border border-teal-200 bg-teal-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#0788a6] hover:bg-teal-100 cursor-pointer"
            >
              SMS
            </button>
          </div>
        </td>

        <td className="px-2 py-2.5 text-slate-600">{row.vorgangsart}</td>
        <td className="px-2 py-2.5 font-mono text-[11px] text-slate-700">
          {row.naechsterTermin}
        </td>

        {/* Status */}
        <td className="px-2 py-2.5">
          <span
            className={cn(
              "inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold",
              row.status === "Offen"
                ? "bg-teal-50 text-[#0788a6]"
                : "bg-emerald-50 text-emerald-700"
            )}
          >
            {row.status}
          </span>
        </td>

        {/* Filiale */}
        <td className="px-2 py-2.5">
          <FilialeBadge filiale={row.filiale} />
        </td>

        {/* Mitarbeiter */}
        <td className="px-2 py-2.5">
          <span className="inline-flex rounded border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-indigo-700">
            {row.mitarbeiter}
          </span>
        </td>

        {/* Abschluss Prognose */}
        <td className="px-2 py-2.5">
          <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] text-slate-700">
            <Check className="h-3 w-3 text-emerald-600" />
            {st.prognose}
          </span>
        </td>

        {/* Score Circle */}
        <td className="px-2 py-2.5 text-center">
          <span
            className={cn(
              "inline-flex h-7 w-7 items-center justify-center rounded-full font-mono text-[11px] font-bold tabular-nums",
              getScoreBadgeClass(liveScore)
            )}
          >
            {liveScore.toFixed(1).replace(".", ",")}
          </span>
        </td>

        {/* Versicherung */}
        <td className="px-2 py-2.5">
          <KasseBadge name={row.kasse} />
        </td>

        <td className="px-2 py-2.5 font-mono text-[11px] text-slate-600">
          {row.beginn}
        </td>

        <td className="px-2 py-2.5">
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700">
            {row.dauerTage} Tage
          </span>
        </td>

        <td className="px-2 py-2.5 font-mono text-[11px] text-slate-500">
          {row.abschlussDatum}
        </td>
      </tr>

      {/* AUFGEKLAPPTE 3-CARD DETAIL-ANSICHT */}
      {isExpanded && (
        <tr>
          <td colSpan={13} className="bg-slate-50 p-4 sm:p-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {/* Karte Links: Audiogramm */}
              <AudiogramWidget row={row} />

              {/* Karte Mitte: Beratung & Score (3 interaktive Slider) */}
              <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">
                    Beratung &amp; Score
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold",
                      getScoreBadgeClass(liveScore)
                    )}
                  >
                    Score {liveScore.toFixed(1).replace(".", ",")}
                  </span>
                </div>

                {/* Slider 1: Motivation (45%) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-slate-600">
                      Motivation / Leidensdruck
                    </span>
                    <span className="rounded bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                      {motivationLabels[st.motivation - 1]}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={4}
                    step={1}
                    value={st.motivation}
                    onChange={(e) =>
                      onUpdateState({ motivation: Number(e.target.value) })
                    }
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>

                {/* Slider 2: Max. Sprachverstehen (35%) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-slate-600">
                      Max. Sprachverstehen
                    </span>
                    <span className="rounded bg-emerald-50 px-2 py-0.5 font-mono font-semibold text-emerald-700">
                      {st.speechPct} %
                    </span>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={100}
                    step={5}
                    value={st.speechPct}
                    onChange={(e) =>
                      onUpdateState({ speechPct: Number(e.target.value) })
                    }
                    className="w-full accent-[#0788a6] cursor-pointer"
                  />
                </div>

                {/* Slider 3: Handhabung & Feinmotorik (20%) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-slate-600">
                      Handhabung &amp; Feinmotorik
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                      {handlingLabels[st.handling]}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={3}
                    step={1}
                    value={st.handling}
                    onChange={(e) =>
                      onUpdateState({ handling: Number(e.target.value) })
                    }
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>
              </div>

              {/* Karte Rechts: Aktuelle Ausprobegeräte & Anteile */}
              <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">
                    Aktuelle Ausprobegeräte &amp; Anteile
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateState({ isPrivate: !st.isPrivate })}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    {st.isPrivate ? "Privat" : "GKV"}
                  </button>
                </div>

                <div className="space-y-1 rounded-lg bg-slate-50 p-2.5 text-[11px]">
                  <p>
                    <span className="font-bold text-rose-500">Rechts:</span>{" "}
                    <span className="text-slate-700">{row.geraetRechts}</span>
                  </p>
                  <p>
                    <span className="font-bold text-blue-500">Links:</span>{" "}
                    <span className="text-slate-700">{row.geraetLinks}</span>
                  </p>
                </div>

                {/* 7 Klickbare Preiskategorie-Pills */}
                <div className="flex flex-wrap gap-1">
                  {PRICE_CATEGORIES.map((cat) => {
                    const active = cat.name === st.preiskategorie;
                    return (
                      <button
                        key={cat.name}
                        type="button"
                        onClick={() =>
                          onUpdateState({ preiskategorie: cat.name })
                        }
                        style={
                          active
                            ? { backgroundColor: cat.color, color: "#FFFFFF" }
                            : undefined
                        }
                        className={cn(
                          "rounded-md px-2 py-1 text-[10px] font-semibold transition cursor-pointer",
                          !active &&
                            "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        )}
                      >
                        {cat.name}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-3 gap-2 pt-0.5">
                  <div className="rounded-lg bg-slate-50 px-2.5 py-2">
                    <span className="block text-[9.5px] text-slate-500">
                      Kassenanteil
                    </span>
                    <span className="font-mono text-xs font-bold text-[#0788a6]">
                      {gkvPart.toLocaleString("de-DE")} €
                    </span>
                  </div>
                  <div className="rounded-lg bg-emerald-50/70 px-2.5 py-2">
                    <span className="block text-[9.5px] text-emerald-700">
                      Eigenanteil
                    </span>
                    <span className="font-mono text-xs font-bold text-emerald-800">
                      {eigenPart.toLocaleString("de-DE")} €
                    </span>
                  </div>
                  <div className="rounded-lg bg-slate-900 px-2.5 py-2 text-white">
                    <span className="block text-[9.5px] text-slate-300">
                      Gesamt
                    </span>
                    <span className="font-mono text-xs font-bold">
                      {catObj.gesamt.toLocaleString("de-DE")} €
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
