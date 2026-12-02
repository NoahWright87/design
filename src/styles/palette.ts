import type { Theme } from "../index.js";

/** The color tokens of a `Theme`, all present. */
export type ThemeColors = Required<
  Pick<Theme, "foreground" | "background" | "primary" | "secondary" | "confirm" | "danger" | "warning" | "overlay">
>;

/**
 * The default color palette (orange and purple), as plain values for places
 * CSS custom properties can't reach: generated icons, Open Graph images,
 * canvas drawing. `theme.css` sets the same values as CSS custom properties;
 * `tests/palette.test.mjs` fails if the two drift apart.
 */
export const defaultTheme: ThemeColors = {
  foreground: "#2a1328",
  background: "#f2e3f1",
  primary: "#d75b1d",
  secondary: "#6e356a",
  confirm: "#16a34a",
  danger: "#dc2626",
  warning: "#eab308",
  overlay: "rgba(15, 23, 42, 0.6)",
};

/** Dark-mode counterpart of `defaultTheme`, applied under `:root[data-theme="dark"]`. */
export const defaultDarkTheme: ThemeColors = {
  foreground: "#f2e3f1",
  background: "#1a0a18",
  primary: "#e8773a",
  secondary: "#a05a9c",
  confirm: "#22c55e",
  danger: "#f87171",
  warning: "#facc15",
  overlay: "rgba(0, 0, 0, 0.65)",
};
