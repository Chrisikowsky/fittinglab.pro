"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Database,
  Lock,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  AKUSCOPE_ARCHITECTURE_STEPS,
  AKUSCOPE_BRAND,
  AKUSCOPE_FAQS,
  AKUSCOPE_FEATURE_PILLARS,
  AKUSCOPE_ONBOARDING_STEPS,
  AKUSCOPE_PAIN_POINTS,
  AKUSCOPE_SYMBOL_COLORS,
  COBRANDING_THEMES,
} from "@/data/akuscope";
import type { LabProject } from "@/data/projects";
import { AkuScopeLiveExplorer } from "@/components/akuscope/AkuScopeLiveExplorer";
import {
  AkuScopePricingSection,
  type SelectedPricingInquiry,
} from "@/components/akuscope/AkuScopePricingSection";
import { AkuScopeHeroMockup } from "@/components/akuscope/AkuScopeVisuals";
import { cn } from "@/lib/utils";

interface AkuScopeDetailViewProps {
  project: LabProject;
  nextProject: LabProject;
}

export function AkuScopeDetailView({
  project,
  nextProject,
}: AkuScopeDetailViewProps) {
  const [cobrandIdx, setCobrandIdx] = useState(0);
  const [faqFilter, setFaqFilter] = useState<
    "Alle" | "Preise & Pakete" | "Technik & Alltag"
  >("Alle");
  const [openFaqQuestion, setOpenFaqQuestion] = useState<string | null>(
    AKUSCOPE_FAQS[0]?.question ?? null
  );
  const [selectedPlan, setSelectedPlan] =
    useState<SelectedPricingInquiry | null>(null);

  // Abschluss-Formular (Sektion 10)
  const [leadName, setLeadName] = useState("");
  const [leadBusiness, setLeadBusiness] = useState("");
  const [leadContact, setLeadContact] = useState("");
  const [hasAkuWin, setHasAkuWin] = useState<"Ja" | "Nein">("Ja");

  const currentTheme = COBRANDING_THEMES[cobrandIdx];

  const handleSelectPlan = (selection: SelectedPricingInquiry) => {
    setSelectedPlan(selection);
    const branchSuffix =
      selection.branches >= 10
        ? "10+ Standorte"
        : `${selection.branches} ${
            selection.branches === 1 ? "Standort" : "Standorte"
          }`;
    if (!leadBusiness.trim()) {
      setLeadBusiness(`(${branchSuffix})`);
    }
    const target = document.getElementById("akuscope-anfrage");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const planText = selectedPlan
      ? `${selectedPlan.planName} (${selectedPlan.monthlyLabel})`
      : "Live-Einblick / allgemeine Anfrage";
    const subject = encodeURIComponent(
      `[akuscope] ${
        selectedPlan ? `Anfrage ${selectedPlan.planName}` : "15-Min. Live-Einblick"
      } – ${leadBusiness || leadName || "Anfrage"}`
    );
    const body = encodeURIComponent(
      `Hallo Christoph,\n\nich möchte gern einen unverbindlichen 15-Minuten Live-Einblick in akuscope vereinbaren bzw. das Paket anfragen.\n\nInteresse / Paket: ${planText}\nName: ${
        leadName || "-"
      }\nBetrieb / Anzahl Filialen: ${leadBusiness || "-"}\nE-Mail / Telefon: ${
        leadContact || "-"
      }\nAkuWin vorhanden?: ${hasAkuWin}\n`
    );
    window.location.href = `mailto:info@fittinglab.pro?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-[#F4F4F4] pt-24 text-[#2B2C35]">
      {/* =========================================================
          SEKTIONS-ANKER LEISTE (Sektion 0 Blueprint)
      ========================================================= */}
      <div className="border-y border-black/[0.06] bg-[#F4F4F4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <div className="flex items-center gap-4">
            <Link
              href="/#projekte"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition hover:text-[#18181B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Alle Projekte</span>
            </Link>
            <span className="h-4 w-px bg-slate-300" aria-hidden="true" />
            <div className="rounded-lg bg-white px-3 py-1.5">
              <Image
                src={AKUSCOPE_BRAND.logoLight}
                alt="akuscope"
                width={132}
                height={24}
                unoptimized
                className="h-5 w-auto sm:h-6"
              />
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-600">
            <a href="#problem" className="transition hover:text-[#18181B]">
              Das Problem
            </a>
            <a href="#funktionen" className="transition hover:text-[#18181B]">
              Live-System (5 Ansichten)
            </a>
            <a href="#co-branding" className="transition hover:text-[#18181B]">
              Co-Branding
            </a>
            <a href="#ablauf" className="transition hover:text-[#18181B]">
              Ablauf
            </a>
            <a href="#preise" className="transition hover:text-[#18181B]">
              Preise
            </a>
            <a href="#faq" className="transition hover:text-[#18181B]">
              FAQ
            </a>
          </nav>

          <a
            href="#akuscope-anfrage"
            className="rounded-xl bg-[#008BDA] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0074b8]"
          >
            Live-Einblick anfragen
          </a>
        </div>
      </div>

      {/* =========================================================
          SEKTION 1: HERO (ABOVE THE FOLD)
      ========================================================= */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-[#18181B] shadow-2xs">
                <Image
                  src={AKUSCOPE_BRAND.symbolCompact}
                  alt="akuscope Symbol"
                  width={16}
                  height={16}
                  unoptimized
                  className="h-4 w-4 object-contain"
                />
                <span>Für Hörakustikbetriebe mit AkuWin ERP</span>
              </div>

              <h1 className="text-3xl font-bold tracking-[-0.025em] text-[#18181B] sm:text-5xl sm:leading-[1.08]">
                Dein AkuWin kann abrechnen. Mit{" "}
                <span className="text-[#008BDA]">akuscope</span> steuerst du
                deinen Betrieb.
              </h1>

              <p className="text-base leading-relaxed text-[#52525B] sm:text-lg">
                Das branchenspezifische Echtzeit-Cockpit für selbständige
                Hörakustiker: Offene Ausproben im Blick behalten, echte
                Netto-Deckungsbeiträge pro Filiale sehen, Serviceverträge per
                Klick verlängern, 3D-Otoplastiken verfolgen und Kundenfeedback
                direkt per SMS einholen – ohne Systemwechsel.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#akuscope-anfrage"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#008BDA] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0074b8]"
                >
                  <span>15-Minuten Live-Einblick buchen</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#funktionen"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                >
                  <span>5 Live-Screens entdecken</span>
                  <ArrowDown className="h-4 w-4 text-slate-500" />
                </a>
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2.5 pt-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#0EB16A]" />
                  Kein Eingriff in deine AkuWin-Daten
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Database className="h-4 w-4 text-[#008BDA]" />
                  Isolierte Datenbank pro Betrieb
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#EB7000]" />
                  Entwickelt im Alltag von 3 Meisterfilialen
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <AkuScopeHeroMockup />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SEKTION 2: DER SCHMERZ-ABGLEICH
      ========================================================= */}
      <section id="problem" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#008BDA] uppercase">
              Kommt dir das aus deinem Alltag bekannt vor?
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.02em] text-[#18181B] sm:text-4xl">
              Warum Excel und Zettel neben AkuWin irgendwann nicht mehr reichen
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {AKUSCOPE_PAIN_POINTS.map((pain) => (
              <div
                key={pain.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <span
                    className="mb-4 block h-2.5 w-8 rounded-full"
                    style={{ backgroundColor: pain.accent }}
                  />
                  <h3 className="text-base font-bold text-[#18181B]">
                    {pain.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#2B2C35]">
                    {pain.question}
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-[#52525B]">
                  {pain.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SEKTION 3: DAS ARCHITEKTUR-PRINZIP (DARK #000000)
      ========================================================= */}
      <section className="bg-white pb-16 md:pb-24">
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="rounded-3xl bg-[#000000] p-8 text-white sm:p-12 lg:p-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#009EC0] uppercase">
                Behalte dein AkuWin – veredle den Alltag
              </p>
              <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
                Kein Systemwechsel. Keine Umschulung. Am selben Tag startklar.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {AKUSCOPE_ARCHITECTURE_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                >
                  <span
                    className="font-mono text-sm font-bold"
                    style={{ color: step.accent }}
                  >
                    {step.num}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SEKTION 4: LIVE-SYSTEM EXPLORER (ALLE 5 ECHTEN SCREENS + SMS/STL)
      ========================================================= */}
      <section id="funktionen" className="bg-[#F4F4F4] py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#008BDA] uppercase">
                Live-Einblick in die Oberfläche
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#18181B] sm:text-4xl">
                Klicke dich direkt durch akuscope
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#52525B] sm:text-sm">
              Kein starres Bild, sondern zum Ausprobieren: Alle Listen,
              Audiogramme, Auswertungen und Schieberegler funktionieren hier
              direkt im Browser mit Beispieldaten.
            </p>
          </div>

          {/* Die 5 vollwertigen Live-Screens im Original-akuscope-Look */}
          <AkuScopeLiveExplorer />

          {/* 6 Produkt-Säulen Zusammenfassung direkt darunter */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AKUSCOPE_FEATURE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-1 rounded-full shrink-0"
                      style={{ backgroundColor: pillar.badgeColor }}
                    />
                    <h3 className="text-sm font-bold text-[#18181B]">
                      {pillar.title}
                    </h3>
                  </div>
                  {pillar.statusBadge && (
                    <span className="rounded-full border border-[#6B55DF]/25 bg-[#6B55DF]/8 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#6B55DF]">
                      {pillar.statusBadge}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                  {pillar.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SEKTION 5: WHITE-LABEL CO-BRANDING DEMO
      ========================================================= */}
      <section
        id="co-branding"
        className="border-y border-slate-200 bg-[#F4F4F4] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#008BDA] uppercase">
                  White-Label Co-Branding
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#18181B] sm:text-4xl">
                  Neutrale Wortmarke. Deine Praxisfarben.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#52525B]">
                  akuscope drängt sich im Praxisalltag nicht vor deine Marke:
                  Logo und Akzentfarbe passen sich automatisch deinem
                  Unternehmen an – von der Navigation bis zur SMS-Feedbackseite
                  für deine Kund:innen.
                </p>
              </div>

              <div>
                <p className="mb-2.5 text-xs font-semibold text-slate-600">
                  Klicke eine Praxisfarbe an und sieh das Co-Branding live:
                </p>
                <div className="flex flex-wrap gap-2">
                  {COBRANDING_THEMES.map((theme, idx) => {
                    const active = idx === cobrandIdx;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => setCobrandIdx(idx)}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer",
                          active
                            ? "border-[#18181B] bg-[#18181B] text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        )}
                      >
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: theme.accent }}
                        />
                        <span>{theme.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {AKUSCOPE_SYMBOL_COLORS.map((col) => (
                  <span
                    key={col.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-sm"
                      style={{ backgroundColor: col.hex }}
                    />
                    {col.meaning}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                style={{ backgroundColor: currentTheme.surfaceBg }}
                className="rounded-3xl border border-slate-200 p-5 shadow-sm transition-colors duration-300 sm:p-7"
              >
                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Image
                      src={AKUSCOPE_BRAND.logoLight}
                      alt="akuscope"
                      width={110}
                      height={20}
                      unoptimized
                      className="h-5 w-auto"
                    />
                    <span className="text-slate-300">×</span>
                    <span
                      style={{
                        backgroundColor: currentTheme.softBg,
                        color: currentTheme.accent,
                      }}
                      className="rounded-lg px-2.5 py-1 text-xs font-bold transition-colors duration-300"
                    >
                      {currentTheme.practice}
                    </span>
                  </div>

                  <span
                    style={{
                      backgroundColor: currentTheme.accent,
                      color: currentTheme.contrastText,
                    }}
                    className="rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-colors duration-300"
                  >
                    + Neue Aufgabe
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                    <span className="font-mono text-[10px] text-slate-400 uppercase">
                      Team-Navigation
                    </span>
                    <div className="flex gap-1.5">
                      <span
                        style={{
                          backgroundColor: currentTheme.softBg,
                          color: currentTheme.accent,
                        }}
                        className="rounded-lg px-2.5 py-1 text-xs font-semibold"
                      >
                        Anpassungen
                      </span>
                      <span className="rounded-lg px-2.5 py-1 text-xs text-slate-500">
                        Auswertung
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Automatische Kontrastfarbe:{" "}
                      <strong className="font-mono text-[#18181B]">
                        {currentTheme.contrastText}
                      </strong>
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                    <span className="font-mono text-[10px] text-slate-400 uppercase">
                      SMS-Kundenbewertung
                    </span>
                    <p className="text-xs font-bold text-[#18181B]">
                      Hallo Frau Bergmann, wie hören Sie mit Ihrem Testgerät?
                    </p>
                    <button
                      type="button"
                      style={{
                        backgroundColor: currentTheme.accent,
                        color: currentTheme.contrastText,
                      }}
                      className="w-full rounded-xl py-2 text-xs font-semibold transition-colors duration-300"
                    >
                      Feedback absenden
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SEKTION 6: IN 3 SCHRITTEN IM EINSATZ
      ========================================================= */}
      <section id="ablauf" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#008BDA] uppercase">
              So startet ein Betrieb
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#18181B] sm:text-4xl">
              Startklar ohne Praxis-Ausfall
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {AKUSCOPE_ONBOARDING_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-xs font-bold uppercase"
                    style={{ color: item.accent }}
                  >
                    {item.step}
                  </span>
                  <Lock className="h-4 w-4 text-slate-300" />
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#18181B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SEKTION 7: ÜBER DEN URSPRUNG (FOUNDER STORY)
      ========================================================= */}
      <section className="bg-white pb-16 md:pb-24">
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="rounded-3xl border border-slate-200 bg-[#F4F4F4] p-7 sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="flex justify-center md:col-span-3">
                <div className="relative h-48 w-48 overflow-hidden rounded-full sm:h-56 sm:w-56">
                  <Image
                    src="/hero/Christoph_Schulte_Hoerakustik_2.jpg"
                    alt="Christoph Schulte – fittinglab"
                    fill
                    sizes="(max-width: 768px) 192px, 224px"
                    className="object-cover object-[50%_15%]"
                  />
                </div>
              </div>

              <div className="space-y-5 md:col-span-9">
                <p className="text-xs font-semibold tracking-wider text-[#008BDA] uppercase">
                  Über den Ursprung
                </p>
                <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#18181B] sm:text-3xl">
                  Entwickelt für unabhängige Gründer in der Hörakustik, die den Durchblick suchen
                </h2>
                <blockquote className="text-base leading-relaxed text-[#2B2C35] sm:text-lg">
                  „Aus über 20 Jahren Erfahrung im Hörakustik-Handwerk, in der
                  Industrieberatung und in der betriebswirtschaftlichen
                  Praxisbegleitung war immer wieder dasselbe Bild zu sehen: Es
                  fehlt ein einfacher und genauer Überblick, insbesondere bei
                  vielen Mitarbeitern und Standorten. Genau aus diesem Anspruch
                  heraus ist akuscope entstanden: ruhig, präzise und für die
                  tägliche Steuerung unabhängiger Fachbetriebe gebaut.“
                </blockquote>
                <div className="pt-2">
                  <p className="text-sm font-bold text-[#18181B]">
                    Christoph Schulte
                  </p>
                  <p className="text-xs text-[#52525B]">
                    Hörakustikermeister &amp; Betriebswirt (HwO) · Gründer von fittinglab
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SEKTION 8: PREISE, PAKETE & FEATURE-MATRIX
      ========================================================= */}
      <AkuScopePricingSection onSelectPlan={handleSelectPlan} />

      {/* =========================================================
          SEKTION 9: HÄUFIGE FRAGEN (FAQ AKKORDEON)
      ========================================================= */}
      <section id="faq" className="border-t border-slate-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-[#008BDA] uppercase">
              Häufige Fragen
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#18181B] sm:text-4xl">
              Klare Antworten vorab
            </h2>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {(
                [
                  { id: "Alle", label: `Alle (${AKUSCOPE_FAQS.length})` },
                  {
                    id: "Preise & Pakete",
                    label: `Preise & Pakete (${
                      AKUSCOPE_FAQS.filter((f) => f.category === "Preise & Pakete")
                        .length
                    })`,
                  },
                  {
                    id: "Technik & Alltag",
                    label: `Technik & Alltag (${
                      AKUSCOPE_FAQS.filter((f) => f.category === "Technik & Alltag")
                        .length
                    })`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFaqFilter(tab.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer",
                    faqFilter === tab.id
                      ? "border-[#008BDA] bg-[#008BDA] text-white"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {AKUSCOPE_FAQS.filter(
              (f) => faqFilter === "Alle" || f.category === faqFilter
            ).map((faq) => {
              const isOpen = openFaqQuestion === faq.question;
              return (
                <div key={faq.question} className="px-6 py-5">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaqQuestion(isOpen ? null : faq.question)
                    }
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="inline-block font-mono text-[10px] font-semibold tracking-wide text-[#008BDA] uppercase">
                        {faq.category}
                      </span>
                      <span className="block text-sm font-bold text-[#18181B] sm:text-base">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200",
                        isOpen && "rotate-180 text-[#008BDA]"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          SEKTION 10: ABSCHLUSS-CTA (DARK SECTION #000000)
      ========================================================= */}
      <section
        id="akuscope-anfrage"
        className="bg-[#000000] py-16 text-white md:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
              <div className="inline-block py-2">
                <Image
                  src={AKUSCOPE_BRAND.logoDark}
                  alt="akuscope"
                  width={185}
                  height={34}
                  unoptimized
                  className="h-8 w-auto"
                />
              </div>

              <h2 className="text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
                Bereit für den klaren Blick auf deinen Betrieb?
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Buche einen unverbindlichen 15-Minuten-Einblick (von Meister zu
                Meister) oder fordere einen kuratierten Demo-Zugang für deinen
                Betrieb an.
              </p>

              {project.externalUrl && (
                <div>
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#009EC0] transition hover:text-white"
                  >
                    <span>Direkt zu akuscope.de</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 lg:col-span-7">
              {selectedPlan && (
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#008BDA]/40 bg-[#008BDA]/15 px-4 py-3 text-xs text-slate-100">
                  <div>
                    <span className="block font-mono text-[10px] tracking-wider text-[#38bdf8] uppercase">
                      Aus Preiskalkulator übernommen
                    </span>
                    <span className="font-semibold">
                      Paket {selectedPlan.planName} ·{" "}
                      {selectedPlan.monthlyLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPlan(null)}
                    aria-label="Paketauswahl entfernen"
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-slate-300 transition hover:bg-white/20 hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="aku-name"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="aku-name"
                      type="text"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="Dein Name"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#008BDA] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="aku-business"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Betrieb / Anzahl Filialen
                    </label>
                    <input
                      id="aku-business"
                      type="text"
                      value={leadBusiness}
                      onChange={(e) => setLeadBusiness(e.target.value)}
                      placeholder="z. B. Akustik Muster (3 Standorte)"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#008BDA] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="aku-contact"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      E-Mail oder Telefonnummer
                    </label>
                    <input
                      id="aku-contact"
                      type="text"
                      value={leadContact}
                      onChange={(e) => setLeadContact(e.target.value)}
                      placeholder="name@fachgeschaeft.de"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#008BDA] focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="mb-1.5 block text-xs font-medium text-slate-300">
                      AkuWin vorhanden?
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(["Ja", "Nein"] as const).map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setHasAkuWin(val)}
                          className={cn(
                            "rounded-xl border py-2.5 text-xs font-semibold transition cursor-pointer",
                            hasAkuWin === val
                              ? "border-[#008BDA] bg-[#008BDA] text-white"
                              : "border-white/15 bg-black/50 text-slate-300 hover:bg-white/10"
                          )}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#008BDA] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0074b8] cursor-pointer"
                  >
                    <span>Live-Einblick anfragen</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
            <p className="text-xs text-slate-400">
              akuscope · Entwickelt von hoerakustik mit Durchblick
            </p>
            <Image
              src={AKUSCOPE_BRAND.symbolColor}
              alt="akuscope Symbol"
              width={28}
              height={28}
              unoptimized
              className="h-7 w-7 object-contain"
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          NÄCHSTES PROJEKT
      ========================================================= */}
      <div className="bg-[#fbfcfd] py-14">
        <div className="mx-auto max-w-[1440px] px-6">
          <Link
            href={`/projekte/${nextProject.slug}`}
            className="group flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#253c59]/10 bg-white p-8 transition hover:border-[#329ebf]/50 sm:flex-row sm:items-center"
          >
            <div>
              <span className="font-mono text-[11px] tracking-widest text-[#3a6297] uppercase">
                Nächstes Projekt ({nextProject.index})
              </span>
              <h3 className="mt-1.5 text-xl font-bold text-[#253c59] sm:text-2xl">
                {nextProject.title}{" "}
                <span className="text-brand-arc-light">
                  — {nextProject.subtitle}
                </span>
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#253c59] transition group-hover:text-[#329ebf]">
              <span>Ansehen</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
