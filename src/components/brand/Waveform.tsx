import { cn } from "@/lib/utils";

/** Bar heights (0..1) for a voice-like waveform. Same seed, same shape on server and client. */
export function waveformBars(count: number, seed = 0): number[] {
  const bars: number[] = [];
  for (let i = 0; i < count; i += 1) {
    const position = count > 1 ? i / (count - 1) : 0.5;
    const envelope = Math.pow(Math.sin(Math.PI * position), 0.8);
    const ripple =
      0.55 +
      0.45 * Math.abs(Math.sin(i * 1.71 + seed) * 0.7 + Math.sin(i * 0.63 + seed * 1.9) * 0.3);
    bars.push(Math.max(0.08, Math.min(1, envelope * ripple)));
  }
  return bars;
}

/** Decorative waveform with soft sound rings behind it, drawn in the current text color. */
export function WaveformMark({
  bars = 27,
  seed = 0,
  rings = true,
  className,
}: {
  bars?: number;
  seed?: number;
  rings?: boolean;
  className?: string;
}) {
  const heights = waveformBars(bars, seed);
  const step = 100 / bars;
  return (
    <svg viewBox="0 0 100 40" aria-hidden="true" className={cn("overflow-visible", className)}>
      {rings ? (
        <g fill="none" stroke="currentColor" strokeWidth="0.35" opacity="0.28">
          <ellipse cx="50" cy="20" rx="58" ry="21" />
          <ellipse cx="50" cy="20" rx="44" ry="15" />
          <ellipse cx="50" cy="20" rx="30" ry="9.5" />
        </g>
      ) : null}
      {heights.map((height, index) => {
        const barHeight = height * 32;
        return (
          <rect
            key={index}
            x={index * step + step * 0.25}
            y={20 - barHeight / 2}
            width={step * 0.5}
            height={barHeight}
            rx={step * 0.25}
            fill="currentColor"
          />
        );
      })}
    </svg>
  );
}
