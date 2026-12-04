import { useId } from "react";
import type { Mode } from "@/lib/content";

/*
 * The brand mark: the hero blob split along the studio's wave into two halves that drift apart,
 * a deep half and a bright half, for the person and the company. Dust drifts off one edge.
 * The favicons (app/icon.svg, app/studio/icon.svg) and Apple icons are drawn from the same geometry.
 */

export const BLOB = "M34 5.5 C48.5 4.6 59.6 16.4 58.7 31.6 C57.9 46.2 47.2 58.9 31.8 58.4 C17.2 57.9 5.4 47 6.1 32.2 C6.8 17.6 19.6 6.4 34 5.5Z";
export const TOP = "M0 0 H64 V8 C46 12 48 28 32 31.5 C16 35 22 52 0 56 Z";
export const BOTTOM = "M64 64 H0 V56 C22 52 16 35 32 31.5 C48 28 46 12 64 8 Z";

export const MARK = {
  me: { deepA: "#a78bfa", deepB: "#6527e8", deepC: "#3b0fa6", bright: "#d946ef", dust: "#e879f9" },
  studio: { deepA: "#93c5fd", deepB: "#2b5cd9", deepC: "#14224f", bright: "#2dd4bf", dust: "#5eead4" },
} as const;

export default function BrandMark({ mode, size = 32, className = "" }: { mode: Mode; size?: number; className?: string }) {
  const c = MARK[mode];
  const id = `bm-${mode}-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} role="img" aria-label={mode === "me" ? "Motlalepula Sello" : "Sello Software Solutions"}>
      <defs>
        <linearGradient id={`${id}-deep`} x1="0.2" y1="0.05" x2="0.7" y2="0.7">
          <stop offset="0" stopColor={c.deepA} />
          <stop offset="0.55" stopColor={c.deepB} />
          <stop offset="1" stopColor={c.deepC} />
        </linearGradient>
        <radialGradient id={`${id}-shine`} cx="0.32" cy="0.26" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}-top`}>
          <path d={TOP} />
        </clipPath>
        <clipPath id={`${id}-bottom`}>
          <path d={BOTTOM} />
        </clipPath>
      </defs>
      {/* deep half (the person) and bright half (the company), drifting apart along the wave */}
      <g clipPath={`url(#${id}-top)`} transform="translate(-1.6 -1.6)">
        <path d={BLOB} fill={`url(#${id}-deep)`} />
        <path d={BLOB} fill={`url(#${id}-shine)`} />
      </g>
      <g clipPath={`url(#${id}-bottom)`} transform="translate(1.6 1.6)">
        <path d={BLOB} fill={c.bright} />
      </g>
      {/* dust */}
      <circle cx="57.5" cy="7" r="2.4" fill={c.dust} />
      <circle cx="61.2" cy="13.2" r="1.4" fill={c.dust} opacity="0.75" />
    </svg>
  );
}
