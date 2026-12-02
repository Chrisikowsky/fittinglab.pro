"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Target,
  TrendingUp,
  UserCheck,
  Zap,
} from "lucide-react";
import { AcousticCanvas } from "@/components/AcousticCanvas";
import { BrandLogo } from "@/components/BrandLogo";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ProjectWidgetRenderer } from "@/components/InteractivePreviews";
import { AKUSCOPE_BRAND, AKUSCOPE_FEATURE_PILLARS } from "@/data/akuscope";
import { LAB_PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";

const WHY_FITTINGLAB = [
  {
    icon: Zap,
    title: "100 % Echt. Kein Bullshit.",
    text: "Wir liefern keine graue Theorie. Alle Software-Tools und Strategien stammen direkt aus unserer Ideenschmiede und wurden in erfolgreichen, inhabergeführten Akustik-Betrieben hart erprobt.",
  },
  {
    icon: UserCheck,
    title: "Persönlich & Maßgeschneidert",
    text: "Was bewährt ist, muss trotzdem zu dir passen. Wir lassen dich nicht mit Vorlagen allein, sondern passen in der 1:1-Betreuung alles exakt auf dein Fachgeschäft an.",
  },
  {
    icon: TrendingUp,
    title: "Faire Konditionen",
    text: "Weil wir unsere Lösungen selbst für die eigene Praxis entwickelt haben und wissen, was funktioniert, können wir diesen Effizienzvorteil zu absoluten Bestpreisen an dich weitergeben.",
  },
  {
    icon: Target,
    title: "Ausgewählte Partner",
    text: "Klasse statt Masse. Wir arbeiten ganz bewusst nicht mit jedem zusammen, sondern suchen uns unsere Partner gezielt aus. Es muss einfach fachlich und menschlich passen.",
  },
];

const CONTACT_TOPICS = [
  "akuscope v2.0 (15-Min. Live-Einblick)",
  "Soundgrid Pro",
  "Hören im Abo",
  "Performance Marketing",
  "Allgemeiner Austausch",
];

export function HomeShowcase() {
  const [selectedSlug, setSelectedSlug] = useState<string>(LAB_PROJECTS[0].slug);
  const [selectedTopic, setSelectedTopic] = useState(CONTACT_TOPICS[0]);
  const [senderName, setSenderName] = useState("");
  const [senderStudio, setSenderStudio] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const activeIndex = Math.max(
    0,
    LAB_PROJECTS.findIndex((p) => p.slug === selectedSlug)
  );
  const activeProject = LAB_PROJECTS[activeIndex];
  const prevProject =
    LAB_PROJECTS[(activeIndex - 1 + LAB_PROJECTS.length) % LAB_PROJECTS.length];
  const nextProject =
    LAB_PROJECTS[(activeIndex + 1) % LAB_PROJECTS.length];
  const isAkuScope = activeProject.slug === "akuscope";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("info@fittinglab.pro");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[fittinglab] ${selectedTopic} – ${senderStudio || senderName || "Anfrage"}`
    );
    const body = encodeURIComponent(
      `Hallo Christoph,\n\nich melde mich über fittinglab zum Thema „${selectedTopic}“.\n\nName: ${senderName || "-"}\nFachgeschäft / Ort: ${senderStudio || "-"}\n\nNachricht:\n${message || "Lass uns gern kurz telefonieren."}\n`
    );
    window.location.href = `mailto:info@fittinglab.pro?subject=${subject}&body=${body}`;
  };

  return (
    <div className="relative">
      {/* =========================================================
          1. MINIMALIST HERO (Markenpaket: Navy #253c59, Blau #3a6297, Teal #329ebf)
      ========================================================= */}
      <section className="relative flex min-h-[86vh] items-center justify-center overflow-hidden bg-studio-grid pt-28 pb-20">
        <AcousticCanvas />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#fbfcfd] via-transparent to-[#fbfcfd]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs tracking-[0.22em] text-[#3a6297] uppercase"
          >
            Die Ideenschmiede · Aus der Praxis
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="mt-6 text-4xl font-bold tracking-tight text-[#253c59] sm:text-[2.75rem] md:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            Konzepte & Software{" "}
            <br className="hidden sm:inline" />
            für{" "}
            <span className="inline-block text-brand-arc-light">
              unabhängige
            </span>{" "}
            <br className="hidden sm:inline" />
            <span className="inline text-brand-arc-light sm:inline-block sm:whitespace-nowrap">
              Hörakustik-Unternehmen.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="mx-auto mt-7 max-w-[46rem] text-base leading-relaxed text-[#253c59]/70 text-balance sm:text-lg"
          >
            fittinglab bündelt kreative Software-Projekte und Praxis-Systeme für
            inhabergeführte Akustiker – entwickelt von Brancheninsider Christoph
            Schulte aus über 20 Jahren Erfahrung in Industrie und eigenen
            Fachgeschäften.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
          >
            <a
              href="#projekte"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-icon-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,60,89,0.18)] transition-all hover:opacity-95"
            >
              <span>Projekte entdecken</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <Link
              href="/projekte/akuscope"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#253c59]/15 bg-white px-6 py-3.5 text-sm font-medium text-[#253c59] transition hover:border-[#329ebf] hover:text-[#329ebf]"
            >
              <span>akuscope ansehen</span>
              <ArrowUpRight className="h-4 w-4 text-[#329ebf]" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          2. PROJECTS SHOWCASE (#projekte)
      ========================================================= */}
      <section id="projekte" className="border-t border-[#253c59]/8 py-28">
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#3a6297] uppercase">
                Ausgewählte Projekte
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#253c59] sm:text-4xl">
                Woran wir arbeiten.
              </h2>
            </div>

            {/* Direkte Projekt-Auswahl zum Durchklicken */}
            <div className="inline-flex flex-wrap gap-1 self-start rounded-2xl border border-[#253c59]/10 bg-[#f2f6fa] p-1 sm:rounded-full">
              {LAB_PROJECTS.map((proj) => {
                const active = activeProject.slug === proj.slug;
                return (
                  <button
                    key={proj.slug}
                    type="button"
                    onClick={() => setSelectedSlug(proj.slug)}
                    className={cn(
                      "relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer sm:rounded-full sm:px-4",
                      active
                        ? "text-[#253c59]"
                        : "text-[#253c59]/60 hover:text-[#253c59]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="active-project-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        className="absolute inset-0 rounded-xl bg-white shadow-[0_1px_3px_rgba(37,60,89,0.08)] sm:rounded-full"
                      />
                    )}
                    <span className="relative z-10 font-mono text-[10px] font-semibold text-[#329ebf]">
                      {proj.index}
                    </span>
                    <span className="relative z-10 font-semibold">
                      {proj.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Aktives Projekt im Fokus */}
          <SpotlightCard key={activeProject.slug} className="p-6 sm:p-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#3a6297]">
                  <span className="font-semibold text-[#329ebf]">
                    {activeProject.index}
                  </span>
                  <span>·</span>
                  <span>
                    {activeProject.category === "software"
                      ? "Software"
                      : "Praxis-Konzept"}
                  </span>
                  <span>·</span>
                  <span className="text-[#253c59]/75">{activeProject.status}</span>
                  {isAkuScope && (
                    <>
                      <span>·</span>
                      <span className="text-[#253c59]/60">
                        Auf Basis von AkuWin
                      </span>
                    </>
                  )}
                </div>

                {isAkuScope ? (
                  <div className="space-y-3">
                    {/* Offizielles Logo mit Schutzraum auf reinweißem Grund */}
                    <div className="inline-flex items-center rounded-2xl border border-slate-200/80 bg-white px-5 py-3.5">
                      <Image
                        src={AKUSCOPE_BRAND.logoLight}
                        alt="akuscope Logo"
                        width={198}
                        height={36}
                        unoptimized
                        className="h-8 w-auto sm:h-9"
                      />
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-[#253c59] sm:text-2xl">
                      {activeProject.subtitle}
                    </h3>
                  </div>
                ) : (
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-[#253c59] sm:text-3xl">
                      {activeProject.title}
                    </h3>
                    <p className="mt-1 text-base text-[#3a6297]">
                      {activeProject.subtitle}
                    </p>
                  </div>
                )}

                <p className="text-sm leading-relaxed text-[#253c59]/75 sm:text-[15px]">
                  {activeProject.shortPitch}
                </p>

                {isAkuScope ? (
                  <div className="grid gap-2.5 pt-1 sm:grid-cols-2">
                    {AKUSCOPE_FEATURE_PILLARS.map((pillar) => (
                      <div
                        key={pillar.id}
                        className="rounded-xl border border-[#253c59]/8 bg-[#fbfcfd] px-3.5 py-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-2.5 w-1 rounded-full shrink-0"
                              style={{ backgroundColor: pillar.badgeColor }}
                            />
                            <span className="text-xs font-bold text-[#253c59]">
                              {pillar.title}
                            </span>
                          </div>
                          {pillar.statusBadge && (
                            <span className="rounded-full border border-[#6B55DF]/25 bg-[#6B55DF]/8 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#6B55DF]">
                              {pillar.statusBadge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#253c59]/70">
                          {pillar.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-3 pt-1 sm:grid-cols-3">
                    {activeProject.highlights.map((h) => (
                      <div
                        key={h.label}
                        className="rounded-xl border border-[#253c59]/8 bg-[#fbfcfd] px-3.5 py-3"
                      >
                        <span className="block font-mono text-sm font-bold text-[#253c59]">
                          {h.metric}
                        </span>
                        <span className="mt-0.5 block text-[11px] font-semibold text-[#329ebf]">
                          {h.label}
                        </span>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#253c59]/65">
                          {h.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <Link
                    href={`/projekte/${activeProject.slug}`}
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-brand-icon-gradient px-6 py-3 text-xs font-semibold tracking-wide text-white transition-all hover:opacity-95"
                  >
                    <span>
                      {isAkuScope
                        ? "Alle Infos & Details ansehen"
                        : activeProject.category === "software"
                          ? "Projektseite öffnen"
                          : "Konzept im Detail ansehen"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                  </Link>

                  {activeProject.externalUrl && (
                    <a
                      href={activeProject.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#3a6297] transition hover:text-[#329ebf]"
                    >
                      <span>{activeProject.externalLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <ProjectWidgetRenderer widget={activeProject.widget} />
              </div>
            </div>

            {/* Vorheriges / Nächstes Projekt direkt durchklicken */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#253c59]/10 pt-6">
              <button
                type="button"
                onClick={() => setSelectedSlug(prevProject.slug)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#253c59]/70 transition hover:text-[#253c59] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>
                  {prevProject.index} · {prevProject.title}
                </span>
              </button>

              <span className="font-mono text-[11px] text-[#3a6297]">
                Projekt {activeIndex + 1} von {LAB_PROJECTS.length}
              </span>

              <button
                type="button"
                onClick={() => setSelectedSlug(nextProject.slug)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#253c59] transition hover:text-[#329ebf] cursor-pointer"
              >
                <span>
                  {nextProject.index} · {nextProject.title}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* =========================================================
          3. WARUM FITTINGLAB? (4 Praxis-Prinzipien Cards)
      ========================================================= */}
      <section className="border-y border-[#253c59]/8 bg-[#f4f7fa] py-24">
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#253c59] sm:text-4xl">
              Warum{" "}
              <span className="text-brand-arc-light">fittinglab</span>?
            </h2>
            <p className="mt-3 text-base text-[#253c59]/70">
              Praxiserprobte Konzepte & Software statt leerer Agentur-Versprechen.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_FITTINGLAB.map((item) => {
              const Icon = item.icon;
              return (
                <SpotlightCard
                  key={item.title}
                  className="flex flex-col justify-between p-7"
                >
                  <div>
                    <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#f2f6fa] text-[#329ebf]">
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </div>
                    <h3 className="text-base font-bold tracking-tight text-[#253c59]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-[#253c59]/70 sm:text-[13px]">
                      {item.text}
                    </p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. EDITORIAL FOUNDER SECTION (#ueber-uns)
      ========================================================= */}
      <section id="ueber-uns" className="py-28">
        <div className="mx-auto max-w-[1440px] px-6">
          <div className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
            {/* Links: Text, Überschrift & Unterschrift */}
            <div className="space-y-7 md:col-span-7 lg:col-span-8">
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#3a6297] uppercase">
                  Über fittinglab · Christoph Schulte
                </p>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#253c59] sm:text-4xl">
                  Handwerk, Industrie &amp;{" "}
                  <span className="text-brand-arc-light">
                    eigene Praxis.
                  </span>
                </h2>
              </div>

              <div className="max-w-3xl space-y-4 text-base leading-relaxed text-[#253c59]/75">
                <p>
                  Seit 2007 bin ich mit Begeisterung in der Hörakustik zuhause:
                  Nach meiner Ausbildung (2007–2010) und intensiven Jahren in
                  der Hörsystemanpassung folgte 2012–2015 die Weiterbildung zum{" "}
                  <strong className="font-semibold text-[#253c59]">
                    Hörakustikermeister &amp; Betriebswirt (HwO)
                  </strong>
                  . Den Bereichen Messtechnik, Audiologie, Otoplastik und
                  Softwareentwicklung galt dabei schon immer mein besonderes
                  Interesse.
                </p>
                <p>
                  Seit 2016 verbinde ich diese Basis mit dem Blick aus der
                  Industrie – im Training und in der Beratung für Gründer,
                  Einzelbetriebe und mittelständische Hörakustik-Unternehmen.
                  Parallel haben wir 2020 unseren eigenen inhabergeführten
                  Akustikbetrieb mit heute 3 Standorten und 12 Mitarbeitenden
                  aufgebaut.{" "}
                  <strong className="font-semibold text-[#253c59]">
                    fittinglab
                  </strong>{" "}
                  bündelt genau diese Erfahrung in durchdachten Werkzeugen und
                  Konzepten für Kollegen.
                </p>
              </div>

              {/* Signature on Light Paper */}
              <div className="pt-1">
                <div className="relative mb-2 h-14 w-44">
                  <Image
                    src="/Unterschrift_ChristophSchulte.svg"
                    alt="Unterschrift Christoph Schulte"
                    fill
                    className="object-contain object-left brightness-0 opacity-80"
                  />
                </div>
                <p className="text-sm font-semibold text-[#253c59]">
                  Christoph Schulte
                </p>
                <p className="text-xs text-[#3a6297]">
                  Hörakustikermeister · Betriebswirt (HwO) · Branchen-Insider &amp; Berater
                </p>
              </div>
            </div>

            {/* Rechts: Etwas größeres rundes Porträt ohne Umrandung */}
            <div className="flex justify-center md:col-span-5 md:justify-end lg:col-span-4">
              <div className="relative h-64 w-64 overflow-hidden rounded-full sm:h-72 sm:w-72 lg:h-[340px] lg:w-[340px]">
                <Image
                  src="/hero/Christoph_Schulte_Hoerakustik_2.jpg"
                  alt="Christoph Schulte – Hörakustikermeister & Gründer von fittinglab"
                  fill
                  sizes="(max-width: 768px) 256px, 340px"
                  className="object-cover object-[50%_15%]"
                />
              </div>
            </div>
          </div>

          {/* Unten über die ganze Breite: Lebenslauf / Meilensteine */}
          <div className="mt-14 grid gap-8 border-t border-[#253c59]/10 pt-10 sm:grid-cols-3">
            <div>
              <span className="block font-mono text-sm font-bold text-[#253c59]">
                2007 – 2015
              </span>
              <span className="mt-1 block text-xs font-semibold text-[#3a6297]">
                Handwerk, Meister &amp; Betriebswirt (HwO)
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-[#253c59]/65">
                Hörakustiker mit Fokus auf Hörsystemanpassung, Messtechnik &amp;
                Otoplastik.
              </span>
            </div>
            <div>
              <span className="block font-mono text-sm font-bold text-[#329ebf]">
                Seit 2016
              </span>
              <span className="mt-1 block text-xs font-semibold text-[#3a6297]">
                Industrie &amp; Beratung
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-[#253c59]/65">
                Produkt- &amp; Anpass-Training sowie Beratung für Gründer,
                Fachgeschäfte und den Mittelstand.
              </span>
            </div>
            <div>
              <span className="block font-mono text-sm font-bold text-[#253c59]">
                Seit 2020
              </span>
              <span className="mt-1 block text-xs font-semibold text-[#3a6297]">
                Selbständig · Hörakustikbetrieb, Marketing &amp; Software-Projekte
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-[#253c59]/65">
                Praxiserprobung aller Systeme im eigenen Betrieb mit 3
                Standorten &amp; 12 Köpfen.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. CONTACT SECTION (#kontakt)
          Nutzt gezielt die dunkle Markenfläche (#253c59 -> #3a6297)
          mit dem offiziellen Dunkel-Logo (Bogen #6f9bd4 -> #329ebf)
      ========================================================= */}
      <section id="kontakt" className="border-t border-[#253c59]/8 bg-[#f4f7fa] py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="overflow-hidden rounded-3xl border border-[#253c59]/10 bg-white shadow-[0_20px_50px_-24px_rgba(37,60,89,0.12)]">
            <div className="grid lg:grid-cols-12">
              {/* Left Column: Official Brand Navy -> Blau Diagonal Surface */}
              <div className="flex flex-col justify-between bg-brand-icon-gradient p-8 text-white sm:p-10 lg:col-span-5">
                <div className="space-y-5">
                  <BrandLogo variant="dark" className="h-7" />
                  <h2 className="pt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Kurzer Draht{" "}
                    <span className="text-brand-arc-dark">
                      auf Augenhöhe.
                    </span>
                  </h2>
                  <p className="text-sm leading-relaxed text-white/80">
                    Du möchtest eines der Software-Projekte live sehen oder dich
                    zu einem Konzept austauschen? Schreib mir direkt.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/15">
                  <p className="mb-2 font-mono text-[10px] tracking-widest text-[#6f9bd4] uppercase">
                    Direktkontakt
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono text-xs text-white transition hover:bg-white/15 cursor-pointer"
                  >
                    <span>info@fittinglab.pro</span>
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#6f9bd4]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-white/70" />
                    )}
                  </button>
                </div>
              </div>

              {/* Right Column: Clean White Form */}
              <form
                onSubmit={handleContactSubmit}
                className="space-y-5 p-8 sm:p-10 lg:col-span-7"
              >
                <div>
                  <span className="mb-2.5 block font-mono text-[11px] tracking-wider text-[#3a6297] uppercase">
                    Thema wählen
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {CONTACT_TOPICS.map((topic) => {
                      const active = selectedTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setSelectedTopic(topic)}
                          className={cn(
                            "rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer",
                            active
                              ? "bg-[#253c59] text-white"
                              : "border border-[#253c59]/12 bg-[#fbfcfd] text-[#253c59]/70 hover:text-[#253c59]"
                          )}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Dein Name"
                    className="w-full rounded-xl border border-[#253c59]/12 bg-[#fbfcfd] px-4 py-3 text-sm text-[#253c59] placeholder:text-[#253c59]/40 focus:border-[#329ebf] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="text"
                    value={senderStudio}
                    onChange={(e) => setSenderStudio(e.target.value)}
                    placeholder="Fachgeschäft / Ort"
                    className="w-full rounded-xl border border-[#253c59]/12 bg-[#fbfcfd] px-4 py-3 text-sm text-[#253c59] placeholder:text-[#253c59]/40 focus:border-[#329ebf] focus:bg-white focus:outline-none"
                  />
                </div>

                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Kurze Nachricht (optional)"
                  className="w-full rounded-xl border border-[#253c59]/12 bg-[#fbfcfd] px-4 py-3 text-sm text-[#253c59] placeholder:text-[#253c59]/40 focus:border-[#329ebf] focus:bg-white focus:outline-none"
                />

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-icon-gradient px-7 py-3.5 text-xs font-semibold tracking-wide text-white transition-all hover:opacity-95 cursor-pointer"
                >
                  <span>Nachricht senden</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
