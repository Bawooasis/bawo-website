import { palette } from "../assets/colors.js";
import { semanticTokens } from "../assets/theme.js";

const d = semanticTokens.dark;
const c = palette.copper;
const g = d.accent.heritageGold;

export const COLORS = {
  primary: {
    copper: c.base,
    copperLight: c.bright,
    copperDark: c.deep,
    pumpkin: palette.content.pumpkin,
    gold: g,
    goldLight: "#FFE5A0",
    goldGlow: "#F9C84A",
    goldDark: "#B8750E",
  },
  background: {
    obsidian: palette.obsidian.canvas,
    obsidianLight: palette.obsidian.elevated,
    deepest: "#07050B",
    main: palette.obsidian.canvas,
    surface: palette.obsidian.elevated,
    card: palette.obsidian.elevated,
    dark: {
      primary: palette.obsidian.canvas,
      secondary: palette.obsidian.elevated,
      tertiary: palette.obsidian.depth,
    },
    overlay: {
      light: "rgba(245, 184, 46, 0.08)",
      medium: "rgba(245, 184, 46, 0.14)",
      subtle: "rgba(245, 184, 46, 0.06)",
    },
  },
  text: {
    primary: d.text.primary,
    secondary: d.text.secondary,
    white: d.text.primary,
    muted: d.text.muted,
  },
  border: {
    default: d.border.subtle,
    light: "rgba(245, 184, 46, 0.16)",
    copper: c.base,
    copperLight: c.bright,
  },
  status: {
    success: palette.content.gold,
    error: "#ef4444",
    warning: palette.content.peach,
    info: palette.content.eggplantLight,
  },
  gradients: {
    background: {
      from: "#07050B",
      via: "#07050B",
      to: "#07050B",
      end: "#07050B",
    },
    subtle: {
      from: "#07050B",
      to: "#180B24",
    },
    copper: {
      from: "#FFE5A0",
      to: "#B8750E",
    },
  },
  shadows: {
    default: "rgba(5, 2, 10, 0.45)",
    hover: "rgba(5, 2, 10, 0.6)",
    subtle: "rgba(5, 2, 10, 0.3)",
    glow: "rgba(245, 184, 46, 0.42)",
  },
  utility: {
    transparent: "transparent",
    backdrop: "rgba(7, 5, 11, 0.72)",
    red: "#ef4444",
    redPulse: "#ef4444",
  },
} as const;

export const TAILWIND_COLORS = {
  primary: {
    text: "bawo-text-cta-gradient",
    bg: "bg-[#F5B82E]",
    border: "border-[rgba(245, 184, 46,0.42)]",
    hover: {
      bg: "hover:bg-[#F9C84A]",
      text: "hover:text-[#F9C84A]",
      border: "hover:border-[#F9C84A]",
    },
    focus: {
      border: "focus:border-[#F5B82E]",
    },
  },
  gold: {
    text: "text-[#F5B82E]",
    bg: "bg-[#F5B82E]",
    border: "border-[#F5B82E]",
  },
  gradients: {
    primary: "bg-gradient-to-r from-[#FFE5A0] via-[#F5B82E] to-[#B8750E]",
    primaryHover: "hover:from-[#FFE5A0] hover:to-[#F5B82E]",
    background:
      "bg-gradient-to-b from-[#07050B] via-[#07050B] to-[#07050B]",
    subtle: "bg-gradient-to-b from-[#07050B] to-[#180B24]",
  },
  text: {
    primary: "text-[#F4ECDE]",
    secondary: "text-[#F4ECDE]/90",
    muted: "text-[#E6DCF2]/65",
  },
  bg: {
    obsidian: "bg-[#07050B]",
    deepest: "bg-[#07050B]",
    main: "bg-[#07050B]",
    surface: "bg-[#180B24]",
    card: "bg-[#180B24]/75",
    overlay: {
      light: "bg-[#F5B82E]/10",
      medium: "bg-[#F5B82E]/15",
      subtle: "bg-[#2A193D]/40",
    },
  },
  border: {
    default: "border-[rgba(245, 184, 46,0.22)]",
    light: "border-[rgba(245, 184, 46,0.14)]",
    glass: "border-[rgba(245, 184, 46,0.24)]",
  },
} as const;
