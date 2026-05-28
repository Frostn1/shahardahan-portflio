export const T = {
  bg: "#0a0a0a",
  ink: "#f5f3ee",
  dim: "rgba(245,243,238,0.55)",
  dim2: "rgba(245,243,238,0.75)",
  line: "rgba(245,243,238,0.12)",
  lineSoft: "rgba(245,243,238,0.07)",
  accent: "#FF5C16",
  accentDim: "rgba(255,92,22,0.15)",
  panel: "#111111",
  font: "var(--font-space-grotesk), system-ui, sans-serif",
  display:
    "var(--font-archivo-black), var(--font-space-grotesk), sans-serif",
  mono: "var(--font-jetbrains-mono), ui-monospace, monospace",
} as const;

export const SECTIONS = ["about", "coaching", "athletes", "faq", "contact"] as const;
export const NAV_KEYS = [
  "about",
  "offer",
  "testimonials",
  "common-questions",
  "contact",
] as const;

export type Dict = any;
