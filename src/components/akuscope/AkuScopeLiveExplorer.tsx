"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BarChart3,
  Box,
  ClipboardCheck,
  MessageSquare,
  Package,
  TrendingUp,
  Users,
} from "lucide-react";
import { AKUSCOPE_BRAND } from "@/data/akuscope";
import { ScreenAnpassungen } from "@/components/akuscope/screens/ScreenAnpassungen";
import { ScreenAuswertung } from "@/components/akuscope/screens/ScreenAuswertung";
import { ScreenKunden } from "@/components/akuscope/screens/ScreenKunden";
import { ScreenLager } from "@/components/akuscope/screens/ScreenLager";
import { ScreenMitarbeiter } from "@/components/akuscope/screens/ScreenMitarbeiter";
import {
  ContractRadarPanel,
  OtoplastikLabPanel,
  SmartOmnibarPanel,
  SmsFeedbackCard,
} from "@/components/akuscope/AkuScopeVisuals";
import { cn } from "@/lib/utils";

const EXPLORER_TABS = [
  {
    id: "anpassungen",
    label: "1. Anpassungen",
    badge: "18",
    icon: ClipboardCheck,
  },
  {
    id: "auswertung",
    label: "2. Auswertung",
    icon: BarChart3,
  },
  {
    id: "kunden",
    label: "3. Kunden",
    icon: Users,
  },
  {
    id: "lager",
    label: "4. Lager",
    icon: Package,
  },
  {
    id: "mitarbeiter",
    label: "5. Mitarbeiter",
    icon: TrendingUp,
  },
  {
    id: "extras",
    label: "6. SMS, DIN 5008 & 3D",
    badge: "2",
    icon: MessageSquare,
  },
] as const;

type ExplorerTabId = (typeof EXPLORER_TABS)[number]["id"];

export function AkuScopeLiveExplorer({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [activeTab, setActiveTab] = useState<ExplorerTabId>("anpassungen");

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-[#F0F8FA] text-[#2B2C35] shadow-[0_20px_50px_-24px_rgba(12,62,94,0.16)]">
      {/* Sticky Glass App Header (Authentic akuscope UI Grammar) */}
      <div className="border-b border-black/[0.06] bg-[#F0F8FA]/95 px-4 py-3 backdrop-blur-md sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Links: Produktmarke + hoerakustik mit Durchblick Praxis-CI */}
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-white px-2.5 py-1 shadow-2xs ring-1 ring-slate-200/70">
              <Image
                src={AKUSCOPE_BRAND.logoLight}
                alt="akuscope"
                width={106}
                height={19}
                unoptimized
                className="h-4 w-auto sm:h-[18px]"
              />
            </div>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#0788a6]/10 px-2.5 py-1 text-[11px] font-bold text-[#0788a6]">
              hoerakustik mit Durchblick · 3 Filialen
            </span>
          </div>

          {/* Rechts: Interaktive Navigations-Tabs */}
          <nav
            aria-label="akuscope Live-Ansichten"
            className="flex flex-wrap items-center gap-1"
          >
            {EXPLORER_TABS.map((tab) => {
              const active = tab.id === activeTab;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11px] font-medium transition cursor-pointer sm:px-3 sm:text-xs",
                    active
                      ? "bg-white font-semibold text-[#0788a6] shadow-2xs ring-1 ring-[#0788a6]/20 -translate-y-0.5"
                      : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{tab.label}</span>
                  {"badge" in tab && tab.badge && (
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.2 font-mono text-[10px] font-bold",
                        active
                          ? "bg-[#0788a6] text-white"
                          : "bg-slate-200/80 text-slate-700"
                      )}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* App Body */}
      <div className={cn("p-4 sm:p-5", !compact && "lg:p-6")}>
        {activeTab === "anpassungen" && <ScreenAnpassungen />}
        {activeTab === "auswertung" && <ScreenAuswertung />}
        {activeTab === "kunden" && <ScreenKunden />}
        {activeTab === "lager" && <ScreenLager />}
        {activeTab === "mitarbeiter" && <ScreenMitarbeiter />}
        {activeTab === "extras" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-slate-900 sm:text-xl">
                  SMS-Feedback, Verträge (DIN 5008 + SEPA) &amp; 3D-Otoplastik
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                  Kundenbindung per SMS-Link, automatisches Vertrags-Frühwarnsystem,
                  3D-STL-Laborportal und SmartOmnibar.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#0788a6] ring-1 ring-slate-200">
                <Box className="h-3.5 w-3.5" />
                Musterdaten · Zero-Disruption
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <SmsFeedbackCard />
              <ContractRadarPanel />
              <OtoplastikLabPanel />
              <SmartOmnibarPanel />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
