"use client";

import { useState } from "react";
import { ArrowRight, Check, Minus, ShieldCheck, Sparkles } from "lucide-react";
import {
  AKUSCOPE_FEATURE_MATRIX_GROUPS,
  AKUSCOPE_PRICING_ADDONS,
  AKUSCOPE_PRICING_CAMPAIGN,
  AKUSCOPE_PRICING_PLANS,
  type MatrixCellValue,
  type PricingPlanItem,
} from "@/data/akuscope";
import { cn } from "@/lib/utils";

export interface SelectedPricingInquiry {
  planId: PricingPlanItem["id"];
  planName: string;
  branches: number;
  monthlyLabel: string;
}

interface AkuScopePricingSectionProps {
  onSelectPlan: (selection: SelectedPricingInquiry) => void;
}

const QUICK_BRANCH_OPTIONS = [1, 2, 3, 5, 8, 10] as const;

function MatrixCell({
  cell,
  isProCol = false,
  isEnterpriseCol = false,
}: {
  cell: MatrixCellValue;
  isProCol?: boolean;
  isEnterpriseCol?: boolean;
}) {
  if (cell.type === "yes") {
    return (
      <span
        className={cn(
          "inline-flex h-6 w-6 items-center justify-center rounded-full",
          isProCol
            ? "bg-[#008BDA]/12 text-[#008BDA]"
            : isEnterpriseCol
              ? "bg-slate-900/8 text-slate-900"
              : "bg-emerald-50 text-[#0EB16A]"
        )}
        aria-label="Enthalten"
      >
        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
      </span>
    );
  }

  if (cell.type === "no") {
    return (
      <span
        className="inline-flex h-6 w-6 items-center justify-center text-slate-300"
        aria-label="Nicht enthalten"
      >
        <Minus className="h-3.5 w-3.5" />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap",
        cell.highlight === "emerald"
          ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
          : "bg-slate-100 text-slate-700 border border-slate-200"
      )}
    >
      {cell.label}
    </span>
  );
}

export function AkuScopePricingSection({
  onSelectPlan,
}: AkuScopePricingSectionProps) {
  const [branches, setBranches] = useState<number>(3);
  const extraBranches = Math.max(0, branches - 1);

  const basisMonthly = 119 + extraBranches * 5;
  const basisListMonthly = 219 + extraBranches * 5;
  const proMonthly = 159 + extraBranches * 5;
  const proListMonthly = 259 + extraBranches * 5;

  const formatBranchCount = (count: number) => {
    if (count >= 10) return "10+ Standorte";
    return count === 1 ? "1 Standort" : `${count} Standorte`;
  };

  return (
    <section
      id="preise"
      className="border-t border-slate-200 bg-[#F4F4F4] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6">
        {/* BLOCK 1: Early-Bird-Banner */}
        <div className="flex justify-center">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-amber-200/90 bg-amber-50/90 px-4 py-1.5 text-center text-xs font-medium text-amber-950 shadow-2xs sm:text-sm">
            <Sparkles className="h-4 w-4 shrink-0 text-[#EB7000]" />
            <span>
              <strong className="font-semibold">
                {AKUSCOPE_PRICING_CAMPAIGN.title}:
              </strong>{" "}
              Dauerhaft{" "}
              <strong className="font-semibold">
                100 € / Monat Early-Bird-Vorteil
              </strong>{" "}
              auf Basis &amp; Pro – plus{" "}
              <strong className="font-semibold">890 € Onboarding geschenkt</strong>{" "}
              <span className="text-amber-800">
                (2.090 € Ersparnis im 1. Jahr)
              </span>
              .
            </span>
          </div>
        </div>

        {/* BLOCK 2: Sektions-Header */}
        <div className="mx-auto mt-6 max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-wider text-[#008BDA] uppercase">
            Preise &amp; Pakete · Netto zzgl. MwSt.
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#18181B] sm:text-4xl">
            {AKUSCOPE_PRICING_CAMPAIGN.headline}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#52525B]">
            {AKUSCOPE_PRICING_CAMPAIGN.subheadline}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
            {AKUSCOPE_PRICING_CAMPAIGN.trustBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#0EB16A]" />
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* BLOCK 3: Interaktiver Filial-Rechner */}
        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <label
              htmlFor="akuscope-branch-slider"
              className="text-sm font-semibold text-[#18181B]"
            >
              Anzahl deiner Standorte:
            </label>
            <span className="font-mono text-xl font-bold text-[#008BDA] sm:text-2xl">
              {formatBranchCount(branches)}
            </span>
          </div>

          <div className="mt-4">
            <input
              id="akuscope-branch-slider"
              type="range"
              min={1}
              max={10}
              step={1}
              value={branches}
              onChange={(e) => setBranches(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#008BDA]"
              aria-label="Anzahl der Standorte wählen"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-[#52525B]">Schnellwahl:</span>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_BRANCH_OPTIONS.map((num) => {
                  const active = branches === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setBranches(num)}
                      className={cn(
                        "rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold transition cursor-pointer",
                        active
                          ? "border-[#008BDA] bg-[#008BDA] text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                      )}
                    >
                      {num === 10 ? "10+" : num}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="mt-4 border-t border-slate-100 pt-3 text-center text-xs text-[#52525B]">
            1. Standort inklusive · jede weitere Filiale nur{" "}
            <strong className="font-semibold text-[#18181B]">
              +5 € / Monat
            </strong>{" "}
            · Einrichtungsgebühr bis 31.12.2026:{" "}
            <strong className="font-semibold text-[#0EB16A]">0 €</strong>{" "}
            <span className="line-through text-slate-400">statt 890 €</span>
          </p>
        </div>

        {/* BLOCK 4: Die 3 Tarif-Karten */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {AKUSCOPE_PRICING_PLANS.map((plan) => {
            const isEnterprise = plan.id === "enterprise";
            const isPro = plan.id === "pro";

            const currentMonthly =
              plan.id === "basis"
                ? basisMonthly
                : plan.id === "pro"
                  ? proMonthly
                  : null;
            const currentListMonthly =
              plan.id === "basis"
                ? basisListMonthly
                : plan.id === "pro"
                  ? proListMonthly
                  : null;

            const monthlySummaryLabel =
              currentMonthly !== null
                ? `${currentMonthly} € / Mon. netto (${formatBranchCount(branches)})`
                : `Individuell (${formatBranchCount(branches)})`;

            const emphasizeEnterprise = isEnterprise && branches >= 10;
            const emphasizePro = isPro && branches < 10;

            return (
              <div
                key={plan.id}
                className={cn(
                  "relative flex flex-col justify-between rounded-2xl p-6 transition-all sm:p-7",
                  isEnterprise
                    ? cn(
                        "bg-[#000000] text-white border border-white/15",
                        emphasizeEnterprise
                          ? "ring-2 ring-[#008BDA] shadow-xl"
                          : "shadow-sm"
                      )
                    : cn(
                        "bg-white border",
                        emphasizePro
                          ? "border-[#008BDA] ring-2 ring-[#008BDA] shadow-lg"
                          : isPro
                            ? "border-[#008BDA]/50 shadow-md"
                            : "border-slate-200 shadow-2xs"
                      )
                )}
              >
                <div>
                  {/* Top Badge Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold",
                        isPro
                          ? "bg-[#008BDA] text-white"
                          : isEnterprise
                            ? "border border-white/20 bg-white/10 text-slate-100"
                            : "border border-emerald-200 bg-emerald-50 text-emerald-800"
                      )}
                    >
                      {plan.badgeTop}
                    </span>
                    {!isEnterprise && (
                      <span className="font-mono text-[11px] font-medium text-emerald-700">
                        -100 € / Mon.
                      </span>
                    )}
                  </div>

                  {/* Title & Tagline */}
                  <h3
                    className={cn(
                      "mt-4 text-2xl font-bold tracking-[-0.02em]",
                      isEnterprise ? "text-white" : "text-[#18181B]"
                    )}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-1 text-sm font-medium",
                      isEnterprise ? "text-[#009EC0]" : "text-[#008BDA]"
                    )}
                  >
                    {plan.tagline}
                  </p>
                  <p
                    className={cn(
                      "mt-2 text-xs leading-relaxed",
                      isEnterprise ? "text-slate-300" : "text-[#52525B]"
                    )}
                  >
                    {plan.targetAudience}
                  </p>

                  {/* Price Block */}
                  <div
                    className={cn(
                      "mt-5 border-y py-5",
                      isEnterprise ? "border-white/10" : "border-slate-100"
                    )}
                  >
                    {currentMonthly !== null && currentListMonthly !== null ? (
                      <>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono line-through">
                            {currentListMonthly} €
                          </span>
                          <span>statt {currentListMonthly} € regulär</span>
                        </div>
                        <div className="mt-1 flex items-baseline gap-1.5">
                          <span className="font-mono text-4xl font-bold tracking-tight text-[#18181B]">
                            {currentMonthly} €
                          </span>
                          <span className="text-sm text-[#52525B]">
                            / Monat
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#52525B]">
                          {plan.priceSubline}
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="text-xs text-slate-400">
                          Gruppenpaket &amp; maßgeschneiderte Staffel
                        </div>
                        <div className="mt-1 flex items-baseline gap-2">
                          <span className="font-mono text-4xl font-bold tracking-tight text-white">
                            {plan.priceDisplay}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-300">
                          {plan.priceSubline}
                        </p>
                      </>
                    )}

                    {/* Onboarding Highlight Box */}
                    <div
                      className={cn(
                        "mt-3.5 rounded-xl px-3 py-2 text-xs font-semibold",
                        isEnterprise
                          ? "border border-[#0EB16A]/35 bg-[#0EB16A]/15 text-emerald-300"
                          : "border border-emerald-200 bg-emerald-50 text-emerald-800"
                      )}
                    >
                      <span>{plan.onboardingNotice}</span>
                      {plan.onboardingStrike && (
                        <span className="ml-1.5 font-normal line-through opacity-75">
                          {plan.onboardingStrike}
                        </span>
                      )}
                    </div>

                    {branches >= 10 && !isEnterprise && (
                      <p className="mt-2.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-[11px] font-medium text-slate-700">
                        Hinweis: Ab 10 Standorten empfehlen wir unser
                        individuelles Enterprise-Paket.
                      </p>
                    )}
                  </div>

                  {/* Highlights List */}
                  <ul className="mt-5 space-y-2.5">
                    {plan.highlights.map((item) => (
                      <li
                        key={item.text}
                        className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-[13px]"
                      >
                        <Check
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            isEnterprise
                              ? "text-[#0EB16A]"
                              : isPro
                                ? "text-[#008BDA]"
                                : "text-[#0EB16A]"
                          )}
                        />
                        <span
                          className={cn(
                            isEnterprise ? "text-slate-200" : "text-[#2B2C35]"
                          )}
                        >
                          {item.text}
                          {item.statusBadge && (
                            <span className="ml-1.5 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-200 align-middle">
                              {item.statusBadge}
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectPlan({
                        planId: plan.id,
                        planName: plan.name,
                        branches,
                        monthlyLabel: monthlySummaryLabel,
                      })
                    }
                    className={cn(
                      "inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition cursor-pointer",
                      isPro
                        ? "bg-[#008BDA] text-white hover:bg-[#0074b8] shadow-xs"
                        : isEnterprise
                          ? "bg-white text-[#18181B] hover:bg-slate-100"
                          : "border border-slate-300 bg-white text-[#18181B] hover:bg-slate-50"
                    )}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* BLOCK 5: Optionale Add-ons */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {AKUSCOPE_PRICING_ADDONS.map((addon) => (
            <div
              key={addon.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-[#18181B] sm:text-base">
                      {addon.name}
                    </h3>
                    {addon.statusBadge && (
                      <span className="rounded-full border border-violet-200 bg-violet-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-violet-700">
                        {addon.statusBadge}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-sm font-bold text-[#008BDA]">
                    {addon.price}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {addon.scope}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#52525B] sm:text-[13px]">
                  {addon.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* BLOCK 6: Vollständige Feature-Vergleichsmatrix */}
        <div className="mt-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#008BDA] uppercase">
                Funktionsvergleich im Detail
              </p>
              <h3 className="mt-1 text-xl font-bold tracking-[-0.02em] text-[#18181B] sm:text-2xl">
                Alle Module über Basis, Pro &amp; Enterprise
              </h3>
            </div>
            <p className="font-mono text-xs text-slate-500">
              Alle Preisangaben netto zzgl. MwSt. · Standorte im Rechner:{" "}
              {formatBranchCount(branches)}
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80">
                    <th className="w-[46%] px-5 py-4 text-xs font-bold tracking-wide text-slate-600 uppercase">
                      Modul / Funktion
                    </th>
                    <th className="w-[18%] px-4 py-4 text-center">
                      <span className="block text-sm font-bold text-[#18181B]">
                        Basis
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#0EB16A]">
                        {basisMonthly} € / Mon.
                      </span>
                    </th>
                    <th className="w-[18%] bg-[#008BDA]/[0.05] px-4 py-4 text-center">
                      <span className="block text-sm font-bold text-[#008BDA]">
                        Pro
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#008BDA]">
                        {proMonthly} € / Mon.
                      </span>
                    </th>
                    <th className="w-[18%] px-4 py-4 text-center">
                      <span className="block text-sm font-bold text-[#18181B]">
                        Enterprise
                      </span>
                      <span className="font-mono text-[11px] font-medium text-slate-500">
                        Individuell
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-[13px]">
                  {AKUSCOPE_FEATURE_MATRIX_GROUPS.map((group) => (
                    <MatrixGroupRows
                      key={group.groupTitle}
                      group={group}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-5 text-center">
            <a
              href="#faq"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008BDA] transition hover:text-[#18181B]"
            >
              <span>
                Noch Fragen zu Early-Bird, Team-Logins oder Wechsel zwischen
                Paketen? Antworten ansehen ↓
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function MatrixGroupRows({
  group,
}: {
  group: (typeof AKUSCOPE_FEATURE_MATRIX_GROUPS)[number];
}) {
  return (
    <>
      <tr className="bg-slate-50/90">
        <td
          colSpan={4}
          className="px-5 py-3 text-xs font-bold tracking-wide text-[#18181B]"
        >
          {group.groupTitle}
        </td>
      </tr>
      {group.rows.map((row) => (
        <tr
          key={row.label}
          className="transition-colors hover:bg-slate-50/60"
        >
          <td
            className={cn(
              "px-5 py-3 text-[#2B2C35]",
              row.boldLabel && "font-semibold text-[#18181B]"
            )}
          >
            <span>{row.label}</span>
            {row.statusBadge && (
              <span className="ml-2 inline-flex items-center rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 text-[10px] font-semibold text-violet-700 align-middle">
                {row.statusBadge}
              </span>
            )}
          </td>
          <td className="px-4 py-3 text-center">
            <MatrixCell cell={row.basis} />
          </td>
          <td className="bg-[#008BDA]/[0.03] px-4 py-3 text-center">
            <MatrixCell cell={row.pro} isProCol />
          </td>
          <td className="px-4 py-3 text-center">
            <MatrixCell cell={row.enterprise} isEnterpriseCol />
          </td>
        </tr>
      ))}
    </>
  );
}
