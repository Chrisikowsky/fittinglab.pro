"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  FileText,
  MapPin,
  MessageSquare,
  PackageCheck,
  PhoneCall,
  Star,
  Terminal,
  TrendingUp,
} from "lucide-react";
import {
  AKUSCOPE_BRAND,
  FILIAL_COLORS,
  SAMPLE_OTOPLASTIK,
  SAMPLE_SMS_FEEDBACK,
  SCREEN_AUSWERTUNG_DATA,
} from "@/data/akuscope";
import { cn } from "@/lib/utils";

/* =========================================================
   4.6 MOBILE SMS-FEEDBACK & RÜCKRUF-SYNC CARD
========================================================= */
export function SmsFeedbackCard() {
  const [resolved, setResolved] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3.5">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0788A6]/10 text-[#0788A6]">
            <MessageSquare className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-xs font-bold text-[#18181B]">
              {SAMPLE_SMS_FEEDBACK.kunde} · Filiale{" "}
              {SAMPLE_SMS_FEEDBACK.filiale}
            </p>
            <p className="font-mono text-[10px] text-slate-400">
              ?f={SAMPLE_SMS_FEEDBACK.schluessel} ·{" "}
              {SAMPLE_SMS_FEEDBACK.geraetSnapshot}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-700">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          {SAMPLE_SMS_FEEDBACK.gesamtwert.toFixed(1).replace(".", ",")}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-lg bg-slate-50 px-3 py-2">
          <span className="block text-[10px] text-slate-500">
            Hören &amp; Verstehen
          </span>
          <span className="font-mono font-bold text-[#18181B]">
            ★★★★★ ({SAMPLE_SMS_FEEDBACK.hoerenSterne}/5)
          </span>
        </div>
        <div className="rounded-lg bg-slate-50 px-3 py-2">
          <span className="block text-[10px] text-slate-500">Tragekomfort</span>
          <span className="font-mono font-bold text-[#18181B]">
            ★★★★☆ ({SAMPLE_SMS_FEEDBACK.komfortSterne}/5)
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {SAMPLE_SMS_FEEDBACK.tags.map((tag) => {
          const isCallback = tag.includes("Rückruf");
          return (
            <span
              key={tag}
              className={cn(
                "rounded-md border px-2 py-0.5 text-[10px] font-medium",
                isCallback
                  ? resolved
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-rose-200 bg-rose-50 text-rose-700"
                  : "border-slate-200 bg-slate-50 text-slate-700"
              )}
            >
              {tag}
            </span>
          );
        })}
      </div>

      <p className="rounded-xl bg-[#F4F4F4] px-3.5 py-2.5 text-xs italic leading-relaxed text-slate-700">
        „{SAMPLE_SMS_FEEDBACK.kommentar}“
      </p>

      <div className="flex items-center justify-between gap-2 pt-1">
        <span className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
          <PhoneCall
            className={cn(
              "h-3.5 w-3.5",
              resolved ? "text-[#0EB16A]" : "text-[#ED413B]"
            )}
          />
          {resolved
            ? "Erledigt · Rückruf & Aufgabe abgehakt"
            : SAMPLE_SMS_FEEDBACK.bearbeitetStatus}
        </span>
        <button
          type="button"
          onClick={() => setResolved((v) => !v)}
          className={cn(
            "rounded-lg px-3 py-1.5 text-[11px] font-semibold transition cursor-pointer",
            resolved
              ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
              : "bg-[#18181B] text-white hover:bg-slate-800"
          )}
        >
          {resolved ? "Erledigt ✓" : "Rückruf abhaken"}
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   VERTRÄGE (DIN 5008 + SEPA) / OTOPLASTIK 3D-STL / OMNIBAR
========================================================= */
export function ContractRadarPanel() {
  const [showSepa, setShowSepa] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
            28-Tage-Vorlauf · DIN-5008-Studio
          </span>
          <p className="mt-0.5 text-sm font-bold text-[#18181B]">
            14 auslaufende Servicepakete &amp; Abos erkannt
          </p>
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0EB16A]">
          Druckbereit
        </span>
      </div>

      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => setShowSepa(false)}
          className={cn(
            "rounded-lg px-3 py-1.5 text-[11px] font-medium cursor-pointer transition",
            !showSepa
              ? "bg-[#0EB16A] text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          )}
        >
          Seite 1 · DIN-5008-Anschreiben
        </button>
        <button
          type="button"
          onClick={() => setShowSepa(true)}
          className={cn(
            "rounded-lg px-3 py-1.5 text-[11px] font-medium cursor-pointer transition",
            showSepa
              ? "bg-[#0EB16A] text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          )}
        >
          Seite 2 · SEPA-Lastschriftmandat
        </button>
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-[#fbfcfd] p-4 text-xs text-slate-700 space-y-2">
        {!showSepa ? (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>Vorgang: SV-2026-109 · Filiale Nord</span>
              <span>Treuebonus: -15 %</span>
            </div>
            <p className="font-semibold text-[#18181B]">
              Verlängerung Ihres Rundum-Sorglos-Servicepakets
            </p>
            <p className="leading-relaxed text-slate-600">
              Sehr geehrte Frau Bergmann, Ihr bestehendes Servicepaket für
              Ihre Hörsysteme läuft am 30. des Monats aus. Auf Seite 2 finden Sie
              das bereits vorausgefüllte SEPA-Mandat mit automatischem
              Treuebonus.
            </p>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>SEPA-Basislastschriftmandat</span>
              <span>Gläubiger-ID hinterlegt</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="block text-[9px] text-slate-400">
                  Mandatsreferenz
                </span>
                AK-2026-BER-842
              </div>
              <div className="rounded border border-slate-200 bg-white p-2">
                <span className="block text-[9px] text-slate-400">
                  Intervall / Betrag
                </span>
                Monatlich / 29,00 €
              </div>
            </div>
          </>
        )}
      </div>

      <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
        <FileText className="h-3.5 w-3.5 text-[#0EB16A]" />
        1-Klick-Export inkl. automatischem Versand-Vermerk in der Kundenakte.
      </p>
    </div>
  );
}

export function OtoplastikLabPanel() {
  const timeline = [
    { label: "Abdruck erfasst", time: "Mo 09:15", done: true },
    { label: "Labor-Modellierung", time: "Di 14:40", done: true },
    { label: "3D-STL auf Cloudflare R2", time: "Heute 08:10", active: true },
    { label: "Inhouse-Druck & Abgabe", time: "Geplant", done: false },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] font-semibold text-[#6B55DF] uppercase">
            {SAMPLE_OTOPLASTIK.auftrag} · {SAMPLE_SMS_FEEDBACK.kunde}
          </span>
          <p className="text-sm font-bold text-[#18181B]">
            {SAMPLE_OTOPLASTIK.typ}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800">
            Bald verfügbar
          </span>
          <span className="rounded-full bg-violet-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#6B55DF]">
            {SAMPLE_OTOPLASTIK.status}
          </span>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col items-center justify-center rounded-xl bg-[#18181B] p-4 text-white">
          <svg
            viewBox="0 0 120 90"
            className="h-20 w-28"
            aria-label="3D-STL Vorschau"
          >
            <ellipse
              cx="60"
              cy="46"
              rx="36"
              ry="26"
              fill="none"
              stroke="#6B55DF"
              strokeWidth="1.5"
            />
            <ellipse
              cx="58"
              cy="46"
              rx="26"
              ry="18"
              fill="none"
              stroke="#009EC0"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
            <path
              d="M35 45 C42 28, 72 28, 82 44 C74 58, 45 60, 35 45 Z"
              fill="#6B55DF"
              fillOpacity="0.18"
              stroke="#ffffff"
              strokeWidth="1"
            />
          </svg>
          <span className="mt-1 font-mono text-[10px] text-slate-300">
            R+L .stl Mesh · Cloudflare R2
          </span>
        </div>

        <div className="space-y-2">
          {timeline.map((step) => (
            <div
              key={step.label}
              className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px]"
            >
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    step.active
                      ? "bg-[#6B55DF]"
                      : step.done
                      ? "bg-[#0EB16A]"
                      : "bg-slate-300"
                  )}
                />
                {step.label}
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                {step.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SmartOmnibarPanel() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3.5">
      <div className="flex items-center gap-2 rounded-lg border border-[#EB7000]/40 bg-orange-50/40 px-3 py-2 font-mono text-xs text-[#18181B]">
        <Terminal className="h-3.5 w-3.5 shrink-0 text-[#EB7000]" />
        <span className="truncate">{SAMPLE_OTOPLASTIK.smartOmnibarBeispiel}</span>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#18181B]">
            <PackageCheck className="h-3.5 w-3.5 text-[#EB7000]" />
            <span>Graded Task Aging</span>
          </div>
          <p className="text-[11px] text-slate-600">
            Jede Aufgabe zeigt sofort per Alters-Ampel, was liegenbleibt.
          </p>
          <div className="flex gap-1 pt-0.5 font-mono text-[10px]">
            <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800">
              Heute (9)
            </span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-800">
              Aging (3)
            </span>
            <span className="rounded bg-rose-100 px-1.5 py-0.5 text-rose-800">
              Kritisch (1)
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#18181B]">
            <MapPin className="h-3.5 w-3.5 text-[#008BDA]" />
            <span>Geo-Patientenkarte &amp; HNO</span>
          </div>
          <p className="text-[11px] text-slate-600">
            Leaflet-Clustering nach Einzugsgebiet + Verordner-Auswertung.
          </p>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#008BDA]">
            <CheckCircle2 className="h-3 w-3" /> Filialübergreifend live
          </span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SECTION 1 HERO MOCKUP (BROWSER + MOBIL SMS-OVERLAY)
========================================================= */
export function AkuScopeHeroMockup({ compact = false }: { compact?: boolean }) {
  const { kpis, umsatzMonate } = SCREEN_AUSWERTUNG_DATA;

  return (
    <div className="relative rounded-2xl border border-slate-200/90 bg-[#F0F8FA] p-3.5 sm:p-4">
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-white">
              <Image
                src={AKUSCOPE_BRAND.symbolCompact}
                alt="akuscope Symbol"
                width={18}
                height={18}
                unoptimized
                className="h-4 w-4 object-contain"
              />
            </span>
            <span className="text-xs font-semibold text-[#18181B]">
              hoerakustik mit Durchblick · Live-Cockpit
            </span>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-[#0EB16A]">
            AkuWin Sync aktiv
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
            <span className="flex items-center gap-1 text-[10px] text-slate-500">
              <TrendingUp className="h-3 w-3 text-[#0788a6]" /> Monatsumsatz MTD
            </span>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="font-mono text-base font-bold text-[#18181B] sm:text-lg">
                {kpis.umsatzMTD}
              </span>
              <span className="font-mono text-[10px] font-semibold text-[#0EB16A]">
                {kpis.umsatzMTDDelta}
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-2.5">
            <span className="block text-[10px] text-slate-500">
              Jahresumsatz YTD
            </span>
            <span className="mt-1 block font-mono text-sm font-bold text-[#0788a6] sm:text-base">
              {kpis.umsatzYTD}
            </span>
            <span className="font-mono text-[10px] text-emerald-600">
              {kpis.umsatzYTDDelta} ({kpis.geraeteYTD} HG)
            </span>
          </div>
        </div>

        {/* Gestapelte Filialbalken + Ø 6 Mon. Durchschnittsgraph (12 Monate: Jan–Dez) */}
        {(() => {
          const heroMonths = umsatzMonate.slice(-12);
          const svgW = 460;
          const svgH = 158;
          const padL = 28;
          const padR = 8;
          const padT = 12;
          const plotBottom = 134;
          const plotW = svgW - padL - padR;
          const plotH = plotBottom - padT;
          const colW = plotW / heroMonths.length;
          const barW = 22;

          const avgPoints = heroMonths
            .map((m, i) => {
              const cx = padL + i * colW + colW / 2;
              const cy = plotBottom - (m.avg / 80000) * plotH;
              return `${cx.toFixed(1)},${cy.toFixed(1)}`;
            })
            .join(" ");

          return (
            <div className="mt-3.5">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full h-auto overflow-visible"
                aria-label="Monatsumsatz 12 Monate nach Filialen mit 6-Monats-Durchschnitt"
              >
                {[0, 20000, 40000, 60000, 80000].map((val) => {
                  const y = plotBottom - (val / 80000) * plotH;
                  const showLabel = val === 0 || val === 40000 || val === 80000;
                  return (
                    <g key={val}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={svgW - padR}
                        y2={y}
                        stroke="#e2e8f0"
                        strokeDasharray={val === 0 ? undefined : "2 2"}
                      />
                      {showLabel && (
                        <text
                          x={padL - 4}
                          y={y + 3}
                          textAnchor="end"
                          className="fill-slate-400 font-mono text-[8.5px]"
                        >
                          {val === 0 ? "0" : `${val / 1000}k`}
                        </text>
                      )}
                    </g>
                  );
                })}

                {heroMonths.map((m, i) => {
                  const x = padL + i * colW + (colW - barW) / 2;
                  const hNord = (m.Nord / 80000) * plotH;
                  const hMitte = (m.Mitte / 80000) * plotH;
                  const hSued = (m.Süd / 80000) * plotH;
                  const topY = plotBottom - hNord - hMitte - hSued;
                  const midY = plotBottom - hNord - hMitte;
                  const r = Math.max(0, Math.min(3.5, hSued, barW / 2));

                  return (
                    <g key={m.name}>
                      <rect
                        x={x}
                        y={plotBottom - hNord}
                        width={barW}
                        height={hNord}
                        fill={FILIAL_COLORS.Nord}
                      />
                      <rect
                        x={x}
                        y={midY}
                        width={barW}
                        height={hMitte}
                        fill={FILIAL_COLORS.Mitte}
                      />
                      <path
                        d={`M ${x},${topY + r}
                            Q ${x},${topY} ${x + r},${topY}
                            L ${x + barW - r},${topY}
                            Q ${x + barW},${topY} ${x + barW},${topY + r}
                            L ${x + barW},${midY}
                            L ${x},${midY} Z`}
                        fill={FILIAL_COLORS.Süd}
                      />
                      <text
                        x={x + barW / 2}
                        y={150}
                        textAnchor="middle"
                        className="fill-slate-400 font-mono text-[9px]"
                      >
                        {m.name.split(" ")[0]}
                      </text>
                    </g>
                  );
                })}

                {/* Ø Gesamtumsatz (6 Mon.) Linie mit Kontrast-Halo */}
                <polyline
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity={0.85}
                  strokeWidth={4.2}
                  strokeLinejoin="round"
                  points={avgPoints}
                />
                <polyline
                  fill="none"
                  stroke="#64748b"
                  strokeWidth={2.2}
                  strokeLinejoin="round"
                  points={avgPoints}
                />
                {heroMonths.map((m, i) => {
                  const cx = padL + i * colW + colW / 2;
                  const cy = plotBottom - (m.avg / 80000) * plotH;
                  return (
                    <circle
                      key={`hero-avg-${m.name}`}
                      cx={cx}
                      cy={cy}
                      r={3}
                      fill="#ffffff"
                      stroke="#64748b"
                      strokeWidth={1.9}
                    />
                  );
                })}
              </svg>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-500">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <span
                      className="h-2 w-2 rounded-xs"
                      style={{ backgroundColor: FILIAL_COLORS.Nord }}
                    />
                    Nord
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span
                      className="h-2 w-2 rounded-xs"
                      style={{ backgroundColor: FILIAL_COLORS.Mitte }}
                    />
                    Mitte
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span
                      className="h-2 w-2 rounded-xs"
                      style={{ backgroundColor: FILIAL_COLORS.Süd }}
                    />
                    Süd
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                    <span className="h-0.5 w-3 bg-[#64748b]" /> Ø 6 Mon.
                  </span>
                </div>
                <span className="font-mono text-[9.5px] text-slate-400">
                  Jan–Dez 26
                </span>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Mobil-Overlay: SMS-Kundenfeedback Card */}
      <div
        className={cn(
          "mt-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm",
          !compact && "sm:ml-10"
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0788A6]/10 text-[#0788A6]">
              <MessageSquare className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-bold text-[#18181B]">
                SMS-Feedback · {SAMPLE_SMS_FEEDBACK.kunde}
              </p>
              <p className="truncate font-mono text-[9px] text-slate-400">
                {SAMPLE_SMS_FEEDBACK.geraetSnapshot}
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-700">
            ★ {SAMPLE_SMS_FEEDBACK.gesamtwert.toFixed(1).replace(".", ",")}
          </span>
        </div>
        <p className="mt-1.5 truncate text-[11px] italic text-slate-600">
          „{SAMPLE_SMS_FEEDBACK.kommentar}“
        </p>
      </div>
    </div>
  );
}
