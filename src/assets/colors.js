/**
 * Tier-1 palette — Deep Eggplant + App Gold + Liquid Glass
 * Mirrors the BawoSocial mobile app gold:
 *   Primary Gold: #F5B82E / light #FFE5A0 / glow #F9C84A / deep #B8750E
 *   Deep Eggplant Canvas: #07050B -> #07050B -> #160F24
 *   Gold CTA Button Text: #07050B (Dark Eggplant Bold)
 */
const BRAND_CTA_GOLD = "#F5B82E";
const GOLD_LIGHT = "#FFE5A0";
const GOLD_GLOW = "#F9C84A";
const GOLD_DEEP = "#B8750E";

/** Content palette — UI accents & surfaces */
export const contentPalette = {
  pumpkin: BRAND_CTA_GOLD,
  peach: GOLD_LIGHT,
  gold: BRAND_CTA_GOLD,
  goldGlow: GOLD_GLOW,
  goldDeep: GOLD_DEEP,
  ink: "#07050B",
  navy: "#07050B",
  eggplant: "#160F24",
  eggplantLight: "#2A193D",
};

export const palette = {
  obsidian: {
    /** Deep Eggplant base (#07050B–#07050B) */
    canvas: "#07050B",
    /** Cards, panels, elevated surfaces — Liquid Glass deep eggplant */
    elevated: "#180B24",
    depth: "#160F24",
  },
  content: contentPalette,
  copper: {
    base: GOLD_DEEP,
    bright: BRAND_CTA_GOLD,
    deep: "#7A5A28",
    muted: "#5C4420",
    highlight: GOLD_LIGHT,
  },
  heritageGold: contentPalette.gold,
  sectionTitleAccent: contentPalette.gold,
  /** Dark Eggplant Bold text on all Gold CTA buttons/pills/tabs */
  textOnCta: "#07050B",
  glass: {
    fill: "rgba(28, 19, 43, 0.72)",
    fillRaised: "rgba(38, 24, 58, 0.80)",
    border: "rgba(214, 178, 106, 0.24)",
    borderHairline: "rgba(233, 207, 148, 0.28)",
  },
  brandCtaOrange: BRAND_CTA_GOLD,

  pathwayPillGradient: {
    angle: "135deg",
    stops: [
      "rgba(247, 231, 196, 0.96) 0%",
      "rgba(214, 178, 106, 0.96) 55%",
      "rgba(160, 118, 54, 0.94) 100%",
    ],
  },
  liquidGlass: {
    borderOuter: "rgba(214, 178, 106, 0.36)",
    edgeTop: "rgba(247, 231, 196, 0.34)",
    edgeTopDisabled: "rgba(247, 231, 196, 0.14)",
  },
};
