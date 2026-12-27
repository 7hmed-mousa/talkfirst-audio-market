import { cn } from "@/lib/utils";

import { levelStyle } from "./levels";

/** Small level chip: a colored dot and the level on a soft tint of the same color. */
export function LevelPill({
  level,
  children,
  className,
}: {
  level: string;
  children?: React.ReactNode;
  className?: string;
}) {
  const style = levelStyle(level);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6875rem] leading-none font-bold tracking-wider whitespace-nowrap uppercase",
        style.soft,
        style.text,
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", style.solid)} />
      {level}
      {children}
    </span>
  );
}
