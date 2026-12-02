"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { FILIAL_COLORS, MANUFACTURER_LOGOS } from "@/data/akuscope";
import { cn } from "@/lib/utils";

/* =========================================================
   GEMEINSAME AKUSCOPE UI-GRAMMATIK (ABSCHNITT 4.0)
========================================================= */

export function AnalyticsCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl shadow-sm border-0 ring-1 ring-slate-200/50 bg-gradient-to-b from-slate-50/50 to-white p-5",
        className
      )}
    >
      {children}
    </div>
  );
}

export function KpiTopCard({
  title,
  value,
  badge,
  badgeTone = "neutral",
  icon,
  bottomLeft,
  bottomRight,
  active = false,
  onClick,
}: {
  title: string;
  value: string | number;
  badge?: string;
  badgeTone?: "emerald" | "petrol" | "neutral";
  icon: ReactNode;
  bottomLeft?: ReactNode;
  bottomRight?: ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  const badgeClasses = {
    emerald: "text-emerald-600 font-semibold",
    petrol: "text-[#0788a6] font-medium",
    neutral: "text-slate-500 font-medium",
  }[badgeTone];

  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={cn(
        "rounded-2xl bg-white p-4 sm:p-5 shadow-xs transition",
        onClick && "cursor-pointer hover:ring-slate-300",
        active
          ? "ring-2 ring-[#0788a6] shadow-sm"
          : "ring-1 ring-slate-200/80"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500 truncate">{title}</p>
          <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5">
            <span className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl tabular-nums">
              {value}
            </span>
            {badge && <span className={cn("text-[11px]", badgeClasses)}>{badge}</span>}
          </div>
        </div>
        <div className="shrink-0 rounded-xl bg-gradient-to-br from-[#0788a6]/10 to-[#0b6872]/15 p-2 text-[#0788a6]">
          {icon}
        </div>
      </div>

      {(bottomLeft || bottomRight) && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px]">
          <div>{bottomLeft}</div>
          <div>{bottomRight}</div>
        </div>
      )}
    </div>
  );
}

export function SegmentedPillGroup<T extends string>({
  options,
  value,
  onChange,
  variant = "petrol",
}: {
  options: readonly { value: T; label: string; dotColor?: string }[];
  value: T;
  onChange: (val: T) => void;
  variant?: "petrol" | "dark";
}) {
  return (
    <div className="inline-flex flex-wrap items-center gap-0.5 rounded-xl bg-white/90 p-1 ring-1 ring-slate-200 shadow-2xs">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium transition cursor-pointer sm:px-3",
              active
                ? variant === "dark"
                  ? "bg-slate-900 text-white shadow-2xs"
                  : "bg-[#0788a6] text-white shadow-2xs"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            {opt.dotColor && (
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{
                  backgroundColor: active ? "#ffffff" : opt.dotColor,
                }}
              />
            )}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function TabHeader({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
      <div>
        <h3 className="text-lg font-semibold tracking-[-0.02em] text-slate-900 sm:text-xl">
          {title}
        </h3>
        <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{subtitle}</p>
      </div>
      {right && <div className="flex flex-wrap items-center gap-2">{right}</div>}
    </div>
  );
}

export function FilialeBadge({
  filiale,
}: {
  filiale: "Nord" | "Mitte" | "Süd";
}) {
  const hex = FILIAL_COLORS[filiale];
  return (
    <span
      style={{
        backgroundColor: `${hex}14`,
        borderColor: `${hex}33`,
        color: hex,
      }}
      className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold"
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: hex }}
      />
      {filiale}
    </span>
  );
}

export function KasseBadge({ name }: { name: string }) {
  const palette: Record<string, string> = {
    TK: "bg-sky-50 text-sky-700 border-sky-200",
    Barmer: "bg-emerald-50 text-emerald-700 border-emerald-200",
    AOK: "bg-green-50 text-green-700 border-green-200",
    DAK: "bg-blue-50 text-blue-700 border-blue-200",
    Privat: "bg-slate-100 text-slate-700 border-slate-200",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-tight",
        palette[name] ?? "bg-slate-50 text-slate-700 border-slate-200"
      )}
    >
      {name}
    </span>
  );
}

export function ManufacturerLogo({
  brand,
  className,
}: {
  brand: string;
  className?: string;
}) {
  const src = MANUFACTURER_LOGOS[brand];
  if (!src) {
    return (
      <span className="text-[11px] font-semibold text-slate-700">{brand}</span>
    );
  }
  return (
    <Image
      src={src}
      alt={brand}
      width={64}
      height={20}
      unoptimized
      className={cn("h-4 w-12 object-contain", className)}
    />
  );
}

export function UserAvatar({
  initials,
  color,
  size = "md",
}: {
  initials: string;
  color: string;
  size?: "sm" | "md";
}) {
  return (
    <span
      style={{ backgroundColor: color }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white",
        size === "sm" ? "h-6 w-6 text-[10px]" : "h-8 w-8 text-xs"
      )}
    >
      {initials}
    </span>
  );
}

/* =========================================================
   INTERAKTIVER SVG DONUT CHART MIT ZENTRUM-ANZEIGE
========================================================= */
export interface DonutSlice {
  name: string;
  value: number;
  color: string;
  subLabel?: string;
}

export function DonutChartSvg({
  slices,
  centerTitle,
  centerValue,
  centerSub,
  selectedName,
  onSelect,
  onHover,
  size = 180,
  thickness = 28,
}: {
  slices: DonutSlice[];
  centerTitle?: string;
  centerValue: string;
  centerSub?: string;
  selectedName?: string | null;
  onSelect?: (name: string) => void;
  onHover?: (name: string | null) => void;
  size?: number;
  thickness?: number;
}) {
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;
  const radius = (size - thickness) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;

  const cumulative = slices.reduce<number[]>((acc, slice, idx) => {
    const prevEnd = idx === 0 ? 0 : acc[idx - 1];
    return [...acc, prevEnd + slice.value / total];
  }, []);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90 overflow-visible"
      >
        {slices.map((slice, idx) => {
          const pct = slice.value / total;
          const dash = Math.max(0, pct * circumference - 2);
          const prevPct = idx === 0 ? 0 : cumulative[idx - 1];
          const offset = -prevPct * circumference;
          const isMuted = selectedName && selectedName !== slice.name;

          return (
            <circle
              key={slice.name}
              cx={cx}
              cy={cy}
              r={radius}
              fill="transparent"
              stroke={slice.color}
              strokeWidth={selectedName === slice.name ? thickness + 4 : thickness}
              strokeDasharray={`${dash} ${circumference}`}
              strokeDashoffset={offset}
              opacity={isMuted ? 0.25 : 1}
              className={cn(
                "transition-all duration-200",
                onSelect && "cursor-pointer"
              )}
              onClick={() => onSelect?.(slice.name)}
              onMouseEnter={() => onHover?.(slice.name)}
              onMouseLeave={() => onHover?.(null)}
            />
          );
        })}
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
        {centerTitle && (
          <span className="text-[10px] font-medium text-slate-400">
            {centerTitle}
          </span>
        )}
        <span className="text-sm font-bold text-slate-900 sm:text-base tabular-nums">
          {centerValue}
        </span>
        {centerSub && (
          <span className="text-[10px] text-slate-500">{centerSub}</span>
        )}
      </div>
    </div>
  );
}
