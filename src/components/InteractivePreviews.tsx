"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { AkuScopeHeroMockup } from "@/components/akuscope/AkuScopeVisuals";
import { cn } from "@/lib/utils";
import type { PreviewWidgetType } from "@/data/projects";

export function AkuScopePreview({ expanded = false }: { expanded?: boolean }) {
  return <AkuScopeHeroMockup compact={!expanded} />;
}

const SOUND_SCENES = [
  {
    id: "cafe",
    name: "Bistro & Gespräche",
    db: "68 dB",
    rawBars: [58, 70, 78, 84, 76, 80, 68, 62, 56, 50, 44, 38],
    focusedBars: [18, 22, 34, 76, 88, 92, 84, 70, 34, 22, 16, 12],
    note: "Sprachbereich (1–4 kHz) klar hervorgehoben · +9 dB SNR",
  },
  {
    id: "family",
    name: "Familientisch",
    db: "74 dB",
    rawBars: [54, 66, 74, 82, 88, 84, 80, 74, 64, 54, 44, 36],
    focusedBars: [16, 24, 38, 78, 92, 88, 82, 74, 40, 24, 16, 12],
    note: "Mehrsprecher-Trennung reduziert Nebengeräusche spürbar",
  },
  {
    id: "street",
    name: "Stadtverkehr",
    db: "71 dB",
    rawBars: [88, 84, 76, 66, 58, 54, 50, 46, 42, 38, 34, 30],
    focusedBars: [22, 26, 36, 66, 78, 80, 72, 58, 32, 20, 14, 12],
    note: "Tieffrequenter Roll- & Windschall wird ruhig abgesenkt",
  },
  {
    id: "concert",
    name: "Konzertsaal",
    db: "82 dB",
    rawBars: [66, 72, 78, 82, 86, 85, 80, 76, 72, 66, 60, 54],
    focusedBars: [64, 72, 80, 86, 90, 88, 84, 80, 74, 68, 62, 56],
    note: "Natürliche Dynamik und Oberton-Brillanz bleiben erhalten",
  },
];

export function SoundgridPreview({ expanded = false }: { expanded?: boolean }) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [focusActive, setFocusActive] = useState(true);
  const scene = SOUND_SCENES[sceneIdx];
  const bars = focusActive ? scene.focusedBars : scene.rawBars;

  return (
    <div
      className={cn(
        "rounded-2xl border border-[#253c59]/10 bg-[#f6f9fc] p-5 text-[#253c59]",
        expanded && "p-6 md:p-7"
      )}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] tracking-wider text-[#3a6297] uppercase">
          Soundgrid · Live-Vorschau
        </span>
        <button
          type="button"
          onClick={() => setFocusActive((v) => !v)}
          className={cn(
            "rounded-full px-3 py-1 font-mono text-[11px] transition cursor-pointer",
            focusActive
              ? "bg-brand-icon-gradient text-white"
              : "border border-[#253c59]/15 bg-white text-[#253c59]/75 hover:text-[#253c59]"
          )}
        >
          {focusActive ? "Sprachfokus: Aktiv" : "Unversorgt (A/B)"}
        </button>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-2">
        {SOUND_SCENES.map((s, i) => {
          const active = i === sceneIdx;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSceneIdx(i)}
              className={cn(
                "flex items-center justify-between rounded-xl border px-3 py-2 text-left transition cursor-pointer",
                active
                  ? "border-[#329ebf] bg-white text-[#253c59] shadow-[0_2px_10px_rgba(50,158,191,0.10)]"
                  : "border-[#253c59]/8 bg-white/60 text-[#253c59]/60 hover:bg-white hover:text-[#253c59]"
              )}
            >
              <span className="text-xs font-medium">{s.name}</span>
              <span className="font-mono text-[10px] text-[#3a6297]/75">{s.db}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#253c59]/8 bg-white p-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-[#3a6297]/80">
          <span className="flex items-center gap-1.5 text-[#253c59]">
            <Volume2 className="h-3.5 w-3.5 text-[#329ebf]" />
            Frequenzprofil
          </span>
          <span>250 Hz – 8 kHz</span>
        </div>

        <div className="flex h-24 items-end gap-1.5 pt-2">
          {bars.map((val, idx) => {
            const isSpeechBand = idx >= 3 && idx <= 7;
            return (
              <div key={idx} className="flex h-full flex-1 items-end">
                <motion.div
                  initial={false}
                  animate={{ height: `${val}%` }}
                  transition={{ type: "spring", stiffness: 280, damping: 26 }}
                  className={cn(
                    "w-full rounded-t-sm transition-colors duration-300",
                    focusActive && isSpeechBand
                      ? "bg-gradient-to-t from-[#3a6297] to-[#329ebf]"
                      : focusActive
                      ? "bg-[#6f9bd4]/25"
                      : "bg-[#6f9bd4]/60"
                  )}
                />
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-3 text-xs text-[#253c59]/70">{scene.note}</p>
    </div>
  );
}

export function AboCalculatorPreview({ expanded = false }: { expanded?: boolean }) {
  const [abosPerMonth, setAbosPerMonth] = useState(8);
  const avgMonthlyRate = 69;

  const mrr12 = abosPerMonth * 12 * avgMonthlyRate;
  const mrr36 = abosPerMonth * 36 * avgMonthlyRate;

  return (
    <div
      className={cn(
        "rounded-2xl border border-[#253c59]/10 bg-[#f6f9fc] p-5 text-[#253c59]",
        expanded && "p-6 md:p-7"
      )}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-wider text-[#3a6297] uppercase">
          Planbarkeits-Rechner
        </span>
        <span className="font-mono text-[11px] text-[#253c59]/60">
          Ø {avgMonthlyRate} € / Monat
        </span>
      </div>

      <div className="mb-5 rounded-xl border border-[#253c59]/8 bg-white p-4">
        <div className="mb-2 flex items-baseline justify-between">
          <label htmlFor="abo-slider" className="text-xs text-[#253c59]/75">
            Neue Abo-Kunden pro Monat
          </label>
          <span className="font-mono text-sm font-semibold text-[#253c59]">
            {abosPerMonth} / Monat
          </span>
        </div>
        <input
          id="abo-slider"
          type="range"
          min={3}
          max={25}
          value={abosPerMonth}
          onChange={(e) => setAbosPerMonth(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#6f9bd4]/30 accent-[#329ebf]"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-[#253c59]/8 bg-white p-3.5">
          <span className="block font-mono text-[10px] text-[#3a6297] uppercase">
            Nach 12 Monaten
          </span>
          <span className="mt-1 block text-lg font-bold text-[#253c59] tabular-nums">
            {mrr12.toLocaleString("de-DE")} €
          </span>
          <span className="text-[11px] text-[#253c59]/55">mtl. Basisumsatz</span>
        </div>
        <div className="rounded-xl border border-[#329ebf]/35 bg-white p-3.5">
          <span className="block font-mono text-[10px] text-[#329ebf] uppercase">
            Nach 36 Monaten
          </span>
          <span className="mt-1 block text-lg font-bold text-[#253c59] tabular-nums">
            {mrr36.toLocaleString("de-DE")} €
          </span>
          <span className="text-[11px] text-[#253c59]/65">
            {abosPerMonth * 36} Stammkunden
          </span>
        </div>
      </div>
    </div>
  );
}

const FUNNEL_STEPS = [
  {
    stage: "01 · Regionale Sichtbarkeit",
    detail: "Authentischer Auftritt deines Fachgeschäfts im lokalen Einzugsgebiet.",
    rate: "15 km Radius",
  },
  {
    stage: "02 · Digitaler Bedarfscheck",
    detail: "Gezielte Alltagsfragen qualifizieren echtes Hörinteresse vor dem ersten Anruf.",
    rate: "Vorqualifiziert",
  },
  {
    stage: "03 · Termin in der Kabine",
    detail: "Klarer Gesprächsleitfaden für deinen Empfang sorgt für verlässliche Termine.",
    rate: "1 Partner / Gebiet",
  },
];

export function MarketingFunnelPreview({ expanded = false }: { expanded?: boolean }) {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div
      className={cn(
        "rounded-2xl border border-[#253c59]/10 bg-[#f6f9fc] p-5 text-[#253c59]",
        expanded && "p-6 md:p-7"
      )}
    >
      <div className="mb-3.5 flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-wider text-[#3a6297] uppercase">
          Ablauf · Gebietsschutz
        </span>
        <span className="font-mono text-[11px] text-[#329ebf]">Exklusiv je Region</span>
      </div>

      <div className="space-y-2">
        {FUNNEL_STEPS.map((s, idx) => {
          const isSelected = idx === activeStep;
          return (
            <button
              key={s.stage}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={cn(
                "w-full rounded-xl border p-3 text-left transition cursor-pointer",
                isSelected
                  ? "border-[#329ebf]/60 bg-white text-[#253c59] shadow-[0_2px_10px_rgba(37,60,89,0.04)]"
                  : "border-[#253c59]/8 bg-white/60 text-[#253c59]/65 hover:bg-white hover:text-[#253c59]"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold">{s.stage}</span>
                <span className="font-mono text-[10px] text-[#3a6297]">{s.rate}</span>
              </div>
              {isSelected && (
                <p className="mt-1.5 text-xs leading-relaxed text-[#253c59]/70">{s.detail}</p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectWidgetRenderer({
  widget,
  expanded = false,
}: {
  widget: PreviewWidgetType;
  expanded?: boolean;
}) {
  switch (widget) {
    case "akuscope":
      return <AkuScopePreview expanded={expanded} />;
    case "soundgrid":
      return <SoundgridPreview expanded={expanded} />;
    case "abo-calculator":
      return <AboCalculatorPreview expanded={expanded} />;
    case "marketing-funnel":
      return <MarketingFunnelPreview expanded={expanded} />;
  }
}
