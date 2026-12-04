// Hex mirror of the colour tokens in app/globals.css, for places that need real values
// (SVG presentation attributes and JS colour maths can't read CSS variables). Keep in step.
import type { Mode } from "./content";
import type { Theme } from "./theme";

export type Tokens = { bg: string; surface: string; tint: string; ink: string; muted: string; accent: string; accentInk: string; accent2: string };

export const TOKENS: Record<Mode, Record<Theme, Tokens>> = {
  me: {
    light: { bg: "#faf8ff", surface: "#ffffff", tint: "#ede5ff", ink: "#170d2e", muted: "#4f4566", accent: "#6527e8", accentInk: "#ffffff", accent2: "#c026d3" },
    dark: { bg: "#0c0714", surface: "#150d22", tint: "#231638", ink: "#f4efff", muted: "#b9add2", accent: "#a78bfa", accentInk: "#12081f", accent2: "#f0abfc" },
  },
  studio: {
    light: { bg: "#f5f7fb", surface: "#ffffff", tint: "#e3e9f5", ink: "#0a1530", muted: "#45526b", accent: "#14224f", accentInk: "#ffffff", accent2: "#2b5cd9" },
    dark: { bg: "#050912", surface: "#0a1222", tint: "#0f1d36", ink: "#e7eefa", muted: "#a3b1c9", accent: "#6ea8ff", accentInk: "#04101f", accent2: "#5eead4" },
  },
};
