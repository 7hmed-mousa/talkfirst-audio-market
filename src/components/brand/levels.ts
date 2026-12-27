export interface LevelStyle {
  name: string;
  /** Solid level color. */
  solid: string;
  /** Soft tint of the level color. */
  soft: string;
  /** Level color as text. */
  text: string;
}

const NEUTRAL: LevelStyle = {
  name: "",
  solid: "bg-teal",
  soft: "bg-teal-soft",
  text: "text-teal",
};

const STYLES: Record<string, LevelStyle> = {
  A1: { name: "Beginner", solid: "bg-amber", soft: "bg-amber-soft", text: "text-amber" },
  A2: {
    name: "Elementary",
    solid: "bg-terracotta",
    soft: "bg-terracotta-soft",
    text: "text-terracotta",
  },
  B1: { name: "Intermediate", solid: "bg-indigo", soft: "bg-indigo-soft", text: "text-indigo" },
  B2: { ...NEUTRAL, name: "Upper-intermediate" },
  C1: { ...NEUTRAL, name: "Advanced" },
  C2: { ...NEUTRAL, name: "Proficiency" },
};

/** Amber for A1, Terracotta for A2, Indigo for B1; anything else uses the brand Teal. */
export function levelStyle(level: string): LevelStyle {
  return STYLES[level.toUpperCase()] ?? NEUTRAL;
}
