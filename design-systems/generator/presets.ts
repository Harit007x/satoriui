import { DEFAULT_CONFIG, type GeneratorConfig } from "./generate";

/**
 * Starting points for the generator. Each is a coherent identity rather
 * than a random mix, so picking one and changing a single thing still
 * gives a system that holds together.
 */
export const PRESETS: { id: string; label: string; config: GeneratorConfig }[] = [
  { id: "aurora", label: "Aurora", config: DEFAULT_CONFIG },
  {
    id: "ledger",
    label: "Ledger",
    config: {
      ...DEFAULT_CONFIG,
      slug: "ledger",
      name: "Ledger",
      accent: "#1d4ed8",
      emphasis: "#b45309",
      neutral: "stone",
      radius: 2,
      fonts: "editorial",
      labels: "caps",
      elevation: "flat",
      press: "none",
      ground: "white",
    },
  },
  {
    id: "terminal",
    label: "Terminal",
    config: {
      ...DEFAULT_CONFIG,
      slug: "terminal",
      name: "Terminal",
      accent: "#16a34a",
      emphasis: "#18181b",
      neutral: "zinc",
      radius: 4,
      fonts: "instrument",
      labels: "mono-caps",
      scale: "small",
      density: "compact",
      elevation: "flat",
      press: "nudge",
      ground: "white",
    },
  },
  {
    id: "orchard",
    label: "Orchard",
    config: {
      ...DEFAULT_CONFIG,
      slug: "orchard",
      name: "Orchard",
      accent: "#e11d48",
      emphasis: "#f59e0b",
      neutral: "mauve",
      radius: 14,
      squircle: true,
      fonts: "hanken",
      labels: "plain",
      scale: "large",
      density: "spacious",
      elevation: "soft",
      press: "shrink",
      ground: "tinted",
    },
  },
  {
    id: "harbor",
    label: "Harbor",
    config: {
      ...DEFAULT_CONFIG,
      slug: "harbor",
      name: "Harbor",
      accent: "#0e7490",
      emphasis: "#0f172a",
      neutral: "slate",
      radius: 10,
      fonts: "system",
      labels: "caps",
      elevation: "soft",
      press: "shrink",
      ground: "tinted",
    },
  },
];
