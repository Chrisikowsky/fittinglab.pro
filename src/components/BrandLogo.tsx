import { useId } from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  /**
   * "light" = Standard für helle Flächen (Schrift #253c59, Bogen #3a6297 -> #329ebf)
   * "dark"  = Für Navy und andere dunkle Flächen (Schrift #ffffff, Bogen #6f9bd4 -> #329ebf)
   * "white" = Einfarbig weiß für Fotos und farbige Flächen (#ffffff)
   */
  variant?: "light" | "dark" | "white";
  className?: string;
}

const WORDMARK_PATH =
  "M3.41 25.94H0v-4.22h3.41v-2.3c0 -5.71 2.83 -8.16 7.68 -8.16 1.25 0 2.16 0.14 3.22 0.43v4.42c-0.86 -0.19 -1.63 -0.24 -2.3 -0.24 -2.35 0 -3.46 0.96 -3.46 3.55v2.3h5.62v4.22h-5.62v21.55H3.41v-21.55ZM17.73 13.8c0 -1.92 1.3 -3.31 3.26 -3.31s3.31 1.39 3.31 3.31 -1.44 3.26 -3.31 3.26c-1.97 0 -3.26 -1.39 -3.26 -3.26ZM18.45 21.58h5.14v25.68h-5.14v-25.68ZM32.06 25.8h-3.6v-4.22h3.6v-6.62h5.14v6.62h6v4.22h-6v13.49c0 2.59 1.25 3.74 3.65 3.74 0.77 0 1.58 -0.1 2.5 -0.24v4.56c-1.01 0.19 -2.06 0.38 -3.41 0.38 -4.94 0 -7.87 -2.4 -7.87 -8.16v-13.78ZM49.38 25.8h-3.6v-4.22h3.6v-6.62h5.14v6.62h6v4.22h-6v13.49c0 2.59 1.25 3.74 3.65 3.74 0.77 0 1.58 -0.1 2.5 -0.24v4.56c-1.01 0.19 -2.06 0.38 -3.41 0.38 -4.94 0 -7.87 -2.4 -7.87 -8.16v-13.78ZM65.01 13.8c0 -1.92 1.3 -3.31 3.26 -3.31s3.31 1.39 3.31 3.31 -1.44 3.26 -3.31 3.26c-1.97 0 -3.26 -1.39 -3.26 -3.26ZM65.73 21.58h5.14v25.68h-5.14v-25.68ZM78.88 21.58h5.14v4.03h0.1c1.73 -2.78 4.13 -4.51 8.4 -4.51 6.14 0 8.4 3.41 8.4 9.36v16.8h-5.14v-15.41c0 -4.18 -1.34 -6.34 -4.99 -6.34 -4.13 0 -6.77 2.74 -6.77 7.06v14.69h-5.14v-25.68ZM131.13 21.58v4.08h-4.85c1.01 1.34 1.58 2.83 1.58 4.9 0 5.52 -3.79 9.36 -9.94 9.36 -1.82 0 -3.46 -0.38 -4.8 -1.06 -0.91 0.77 -1.54 1.44 -1.54 2.21 0 4.42 19.63 -1.39 19.63 8.64 0 3.89 -2.74 7.39 -13.01 7.39 -9.12 0 -12.05 -2.54 -12.05 -5.86 0 -2.3 1.15 -3.89 3.36 -5.18 -1.58 -0.72 -2.64 -1.82 -2.64 -3.7 0 -2.16 1.44 -3.89 3.74 -5.04 -1.73 -1.63 -2.74 -3.98 -2.74 -6.82 0 -5.62 3.89 -9.41 9.98 -9.41 1.25 0 2.4 0.19 3.5 0.48h9.74ZM112.6 46.97c-1.73 1.39 -2.06 2.4 -2.06 3.26 0 2.11 2.06 3.41 8.21 3.41 5.42 0 7.54 -1.25 7.54 -3.31 0 -3.55 -8.02 -2.5 -13.68 -3.36ZM123.21 30.5c0 -3.74 -2.06 -5.81 -5.33 -5.81s-5.23 2.06 -5.23 5.81 2.02 5.81 5.23 5.81 5.33 -2.06 5.33 -5.81ZM136.03 11.73h5.14v35.52h-5.14V11.73ZM164.14 43.66h-0.1c-1.73 2.4 -4.66 4.08 -8.93 4.08 -5.47 0 -8.11 -3.07 -8.11 -6.82 0 -7.39 7.49 -7.54 12.77 -8.45 3.84 -0.62 4.37 -0.91 4.37 -2.74 0 -2.69 -1.78 -4.56 -5.28 -4.56s-5.33 1.44 -5.66 4.8h-4.94c0.58 -5.57 3.55 -8.88 10.66 -8.88s10.37 3.41 10.37 10.27v15.89h-5.14v-3.6ZM164.19 34.73c-5.28 1.39 -12.05 0.96 -12.05 5.38 0 2.26 1.92 3.7 4.56 3.7 4.37 0 7.49 -2.64 7.49 -6.82v-2.26ZM176.81 11.73h5.14v13.83h0.1c1.68 -2.64 4.03 -4.46 8.26 -4.46 7.25 0 10.94 5.62 10.94 13.3s-3.98 13.35 -10.99 13.35c-4.08 0 -6.53 -1.82 -8.21 -4.61h-0.1v4.13h-5.14V11.73ZM196.01 34.39c0 -5.86 -2.59 -9.36 -7.2 -9.36s-6.91 3.55 -6.91 9.46 2.16 9.31 6.96 9.31c4.37 0 7.15 -3.36 7.15 -9.41Z";

const ARC_PATH =
  "M162.899 12.323A30.3 30.3 0 1 1 167.412 54.898A2.7 2.7 0 0 1 170.81 50.701A24.9 24.9 0 1 0 167.102 15.714A2.7 2.7 0 0 1 162.899 12.323Z";

/**
 * Offizielles fittinglab Logo H (Master-Vektor aus dem Markenpaket)
 * - Optisch ausgeglichene Buchstabenabstände, Bogenstärke 5,4
 */
export function BrandLogo({ variant = "light", className }: BrandLogoProps) {
  const uid = useId();
  const gradientId = `bogen-${variant}-${uid}`;

  const wordmarkFill = variant === "light" ? "#253c59" : "#ffffff";
  // Auf dunklem Grund (#253c59) startet der Bogen mit Hellblau (#6f9bd4), auf hellem Grund mit Blau (#3a6297)
  const arcStartColor = variant === "dark" ? "#6f9bd4" : "#3a6297";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 1.05 216.78 60.6"
      className={cn("h-8 w-auto select-none", className)}
      aria-label="fittinglab"
      role="img"
    >
      <title>fittinglab</title>
      {variant !== "white" && (
        <defs>
          <linearGradient
            id={gradientId}
            x1="162"
            y1="0"
            x2="217.01"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor={arcStartColor} />
            <stop offset="1" stopColor="#329ebf" />
          </linearGradient>
        </defs>
      )}
      <path fill={wordmarkFill} d={WORDMARK_PATH} />
      <path
        fill={variant === "white" ? "#ffffff" : `url(#${gradientId})`}
        d={ARC_PATH}
      />
    </svg>
  );
}

/**
 * Offizielles fittinglab Icon H8 (Master-Vektor aus icon-rund.svg)
 * - Diagonaler Hintergrund Navy (#253c59) nach Blau (#3a6297)
 * - Äußerer Bogen Hellblau (#6f9bd4) nach Teal (#329ebf)
 * - Innerer Bogen Weiß (#ffffff)
 */
export function BrandIcon({
  rounded = true,
  className,
}: {
  rounded?: boolean;
  className?: string;
}) {
  const uid = useId();
  const bgId = `flBg-${uid}`;
  const arcId = `flArc-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className={cn("h-9 w-9 select-none", className)}
      aria-label="fittinglab Icon"
      role="img"
    >
      <title>fittinglab</title>
      <defs>
        <linearGradient
          id={bgId}
          x1="0"
          y1="0"
          x2="100"
          y2="100"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#253c59" />
          <stop offset="1" stopColor="#3a6297" />
        </linearGradient>
        <linearGradient
          id={arcId}
          x1="24.931"
          y1="0"
          x2="84.5"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#6f9bd4" />
          <stop offset="1" stopColor="#329ebf" />
        </linearGradient>
      </defs>
      <rect
        width="100"
        height="100"
        rx={rounded ? "22.5" : undefined}
        fill={`url(#${bgId})`}
      />
      <path
        fill={`url(#${arcId})`}
        d="M25.818 29.277A33 33 0 1 1 30.732 75.646A4 4 0 0 1 35.767 69.429A25 25 0 1 0 32.044 34.301A4 4 0 0 1 25.818 29.277Z"
      />
      <path
        fill="#ffffff"
        d="M36.324 37.755A19.5 19.5 0 1 1 39.228 65.154A4 4 0 0 1 44.263 58.937A11.5 11.5 0 1 0 42.55 42.778A4 4 0 0 1 36.324 37.755Z"
      />
    </svg>
  );
}
