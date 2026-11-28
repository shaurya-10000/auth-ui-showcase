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
    "--btn-text": brand.buttonText,

    "--text-size": toPx(brand.textSize, 12, 18, 14),
    "--heading-size": toPx(brand.headingSize, 20, 48, 30),
    "--radius-button": toPx(brand.buttonRadius, 0, 32, 16),
    "--radius-input": toPx(brand.inputRadius, 0, 32, 16),
    "--heading-weight": HEADING_WEIGHTS.includes(brand.headingWeight) ? brand.headingWeight : "700",

    ...(font ? { fontFamily: `"${font}", ui-sans-serif, system-ui, sans-serif` } : {}),
  } as CSSProperties;
}

/** Shared styles and modern motion primitives for login and sign-up pages. */
export function themeClasses(isDark: boolean) {
  return {
    page: `relative min-h-screen overflow-hidden flex items-center justify-center p-4 font-sans transition-colors duration-500 bg-[color:var(--page-bg)] ${isDark ? "text-slate-100" : "text-slate-900"}`,
    toggle: `fixed top-6 right-6 z-50 p-2.5 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 ${isDark ? "bg-slate-900/90 text-amber-300 border border-slate-800 hover:bg-slate-800" : "bg-white/90 text-slate-700 border border-slate-200/80 shadow-sm hover:bg-white"}`,
    auraTop: `pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-80 w-[34rem] rounded-full blur-3xl animate-[pulse_7s_ease-in-out_infinite] ${isDark ? "bg-[var(--brand)]/20" : "bg-[var(--brand)]/15"}`,
    auraBottom: `pointer-events-none absolute -bottom-32 right-1/4 h-72 w-72 rounded-full blur-3xl animate-[pulse_9s_ease-in-out_infinite] ${isDark ? "bg-violet-500/15" : "bg-sky-400/20"}`,
    card: `relative z-10 w-full max-w-md rounded-3xl p-8 backdrop-blur-xl transition-all duration-300 animate-[t17Enter_0.55s_cubic-bezier(0.16,1,0.3,1)_both] ${isDark ? "bg-slate-900/75 border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.6)]" : "bg-white/85 border border-slate-200/80 shadow-[0_24px_64px_rgba(15,23,42,0.08)]"}`,
    stagger1: "animate-[t17Rise_0.5s_cubic-bezier(0.16,1,0.3,1)_0.06s_both]",
    stagger2: "animate-[t17Rise_0.5s_cubic-bezier(0.16,1,0.3,1)_0.12s_both]",
    stagger3: "animate-[t17Rise_0.5s_cubic-bezier(0.16,1,0.3,1)_0.18s_both]",
    stagger4: "animate-[t17Rise_0.5s_cubic-bezier(0.16,1,0.3,1)_0.24s_both]",
    heading: "text-[length:var(--heading-size)] font-[weight:var(--heading-weight)] tracking-tight mb-1.5 text-[color:var(--heading-color)]",
    subtitle: "text-[length:var(--text-size)] text-[color:var(--body-color)]",
    fieldLabel: `block text-xs font-semibold uppercase tracking-wider mb-1.5 ${isDark ? "text-slate-300" : "text-slate-700"}`,
    input: `w-full rounded-[var(--radius-input)] px-4 py-3 text-[length:var(--text-size)] border border-[color:var(--field-border)] text-[color:var(--field-text)] outline-none transition-all duration-200 focus:-translate-y-[1px] focus:ring-4 ${isDark ? "bg-slate-950/80 placeholder-slate-500 focus:border-[var(--brand-soft)] focus:ring-[var(--brand)]/25" : "bg-white placeholder-slate-400 focus:border-[var(--brand)] focus:ring-[var(--brand)]/15"}`,
    checkbox: "w-4 h-4 rounded accent-[var(--brand)] cursor-pointer transition-transform active:scale-90",
    checkboxLabel: `flex items-center gap-2 cursor-pointer text-[length:var(--text-size)] ${isDark ? "text-slate-300" : "text-slate-600"}`,
    link: `text-[length:var(--text-size)] font-semibold transition-colors hover:underline ${isDark ? "text-[var(--brand-soft)]" : "text-[var(--brand)]"}`,
    submit: "group w-full py-3 px-5 rounded-[var(--radius-button)] font-semibold text-[length:var(--text-size)] text-[color:var(--btn-text)] bg-[var(--brand)] hover:bg-[var(--brand-strong)] shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] transition-all duration-200 disabled:opacity-60 disabled:translate-y-0",
    footer: `mt-7 pt-5 border-t text-center text-[length:var(--text-size)] ${isDark ? "border-slate-800/80 text-slate-400" : "border-slate-200/80 text-slate-600"}`,
    footerLink: `font-semibold hover:underline ${isDark ? "text-[var(--brand-soft)]" : "text-[var(--brand)]"}`,
  };
}

export const motionKeyframes = `
@keyframes t17Enter {
  0% {
    opacity: 0;
    transform: translateY(18px) scale(0.985);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes t17Rise {
  0% {
    opacity: 0;
    transform: translateY(10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
`;
