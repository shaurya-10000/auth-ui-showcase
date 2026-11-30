import type { CSSProperties } from "react";
import type { Brand } from "./brand";

const mix = (color: string, percent: number, base: string): string =>
  `color-mix(in srgb, ${color} ${percent}%, ${base})`;

/** Parses a numeric brand value, clamps it and returns it as a CSS pixel length. */
const toPx = (value: string, min: number, max: number, fallback: number): string => {
  const parsed = Number(value);
  const safe = Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : fallback;
  return `${safe}px`;
};

const FONT_NAME = /^[A-Za-z0-9 ]+$/;
const HEADING_WEIGHTS = ["500", "600", "700", "800"];

/** Returns the Google Font name to use, or null for the default system font. */
function customFont(family: string): string | null {
  const name = family.trim();
  return name !== "" && name !== "Default" && FONT_NAME.test(name) ? name : null;
}

/** Google Fonts stylesheet URL for the chosen family, or null when no custom font is set. */
export function fontImportUrl(family: string): string | null {
  const name = customFont(family);
  if (!name) return null;
  return `https://fonts.googleapis.com/css2?family=${name.replace(/ /g, "+")}:wght@400;500;600;700;800&display=swap`;
}

/** CSS variables derived from the brand values and dark/light theme colors. */
export function brandVars(brand: Brand, isDark: boolean): CSSProperties {
  const { accent } = brand;
  const font = customFont(brand.fontFamily);

  return {
    "--brand": accent,
    "--brand-soft": mix(accent, 75, "white"),
    "--brand-strong": mix(accent, 85, "black"),

    "--page-bg": isDark ? brand.darkBg : brand.lightBg,
    "--heading-color": isDark ? brand.darkHeading : brand.lightHeading,
    "--body-color": isDark ? brand.darkText : brand.lightText,
    "--field-border": isDark ? brand.darkFieldBorder : brand.lightFieldBorder,
    "--field-text": isDark ? brand.darkFieldText : brand.lightFieldText,
    "--btn-text": isDark ? brand.darkButtonText : brand.buttonText,

    "--text-size": toPx(brand.textSize, 12, 18, 14),
    "--heading-size": toPx(brand.headingSize, 20, 48, 30),
    "--radius-button": toPx(brand.buttonRadius, 0, 32, 12),
    "--radius-input": toPx(brand.inputRadius, 0, 32, 12),
    "--heading-weight": HEADING_WEIGHTS.includes(brand.headingWeight) ? brand.headingWeight : "600",

    ...(font ? { fontFamily: `"${font}", ui-sans-serif, system-ui, sans-serif` } : {}),
  } as CSSProperties;
}

/** Class names shared by the login and sign-up pages. */
export function themeClasses(isDark: boolean) {
  return {
    page: `min-h-screen flex items-center justify-center p-4 font-sans transition-colors duration-300 bg-[color:var(--page-bg)] ${isDark ? "text-zinc-50" : "text-zinc-950"}`,
    toggle: `fixed top-6 right-6 z-50 p-2.5 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 ${isDark ? "bg-zinc-900 text-zinc-200 border border-zinc-800 hover:border-zinc-700" : "bg-white text-zinc-800 border border-zinc-200 shadow-xs hover:border-zinc-300"}`,
    card: `w-full max-w-md rounded-2xl p-8 transition-colors duration-300 ${isDark ? "bg-zinc-900/80 border border-zinc-800" : "bg-white border border-zinc-200/90 shadow-xs"}`,
    heading: "text-[length:var(--heading-size)] font-[weight:var(--heading-weight)] tracking-tight mb-1.5 text-[color:var(--heading-color)]",
    subtitle: "text-[length:var(--text-size)] text-[color:var(--body-color)]",
    fieldLabel: `block text-xs font-medium uppercase tracking-wider mb-1.5 ${isDark ? "text-zinc-300" : "text-zinc-700"}`,
    input: `w-full rounded-[var(--radius-input)] px-4 py-3 text-[length:var(--text-size)] border border-[color:var(--field-border)] text-[color:var(--field-text)] outline-none transition-all duration-200 focus:ring-2 ${isDark ? "bg-zinc-950 placeholder-zinc-500 focus:border-zinc-500 focus:ring-zinc-700/40" : "bg-zinc-50/70 placeholder-zinc-400 focus:bg-white focus:border-[var(--brand)] focus:ring-[var(--brand)]/15"}`,
    checkbox: "w-4 h-4 rounded accent-[var(--brand)] cursor-pointer",
    checkboxLabel: `flex items-center gap-2 cursor-pointer text-[length:var(--text-size)] ${isDark ? "text-zinc-300" : "text-zinc-600"}`,
    link: `text-[length:var(--text-size)] font-medium hover:underline ${isDark ? "text-zinc-200" : "text-zinc-900"}`,
    submit: `w-full py-3 rounded-[var(--radius-button)] font-medium text-[length:var(--text-size)] text-[color:var(--btn-text)] transition-all duration-200 active:scale-[0.99] disabled:opacity-60 ${isDark ? "bg-white hover:bg-zinc-200" : "bg-[var(--brand)] hover:bg-[var(--brand-strong)]"}`,
    footer: `mt-7 pt-5 border-t text-center text-[length:var(--text-size)] ${isDark ? "border-zinc-800 text-zinc-400" : "border-zinc-100 text-zinc-600"}`,
    footerLink: `font-medium underline underline-offset-4 ${isDark ? "text-zinc-200 hover:text-white" : "text-zinc-950 hover:text-zinc-700"}`,
  };
}
