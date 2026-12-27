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
  A1: { name: "Beginner", solid: "bg-ochre", soft: "bg-ochre-soft", text: "text-ochre" },
  A2: { name: "Elementary", solid: "bg-teal", soft: "bg-teal-soft", text: "text-teal" },
  B1: { name: "Intermediate", solid: "bg-navy", soft: "bg-navy-soft", text: "text-navy" },
  B2: { ...NEUTRAL, name: "Upper-intermediate" },
  C1: { ...NEUTRAL, name: "Advanced" },
  C2: { ...NEUTRAL, name: "Proficiency" },
};

/** Ochre gold for A1, Teal for A2, Navy for B1; anything else uses the brand Teal. */
export function levelStyle(level: string): LevelStyle {
  return STYLES[level.toUpperCase()] ?? NEUTRAL;
}
