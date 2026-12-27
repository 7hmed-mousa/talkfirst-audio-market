import { QrCode } from "lucide-react";

import type { Level } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { levelStyle } from "./levels";
import { WaveformMark } from "./Waveform";
import { Wordmark } from "./Wordmark";

const COVERS: Record<Level, { number: string; lines: string[]; seed: number }> = {
  A1: { number: "01", lines: ["Daily Life &", "Self-Expression"], seed: 0.4 },
  A2: { number: "02", lines: ["Everyday Life", "& Customer", "Service"], seed: 2.1 },
  B1: { number: "03", lines: ["Customer Care", "& Problem", "Solving"], seed: 3.7 },
};

function TitleLine({ line }: { line: string }) {
  const parts = line.split("&");
  return (
    <span className="block whitespace-nowrap">
      {parts.map((part, index) => (
        <span key={index}>
          {index > 0 ? <em className="font-semibold">&amp;</em> : null}
          {part}
        </span>
      ))}
    </span>
  );
}

/**
 * A5 front cover of one TalkFirst book. Every measurement scales with the cover's own
 * width, so the same cover stays crisp from a cart thumbnail to the hero.
 */
export function BookCover({ level, className }: { level: Level; className?: string | undefined }) {
  const cover = COVERS[level];
  const style = levelStyle(level);
  const label = `TalkFirst Book ${Number(cover.number)}: ${cover.lines.join(" ")}, ${level} ${style.name}`;

  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "@container relative aspect-[148/210] overflow-hidden rounded-[3%] text-white shadow-book select-none",
        style.solid,
        className,
      )}
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-linear-to-br from-white/10 via-transparent to-ink/15" />
        <div className="absolute inset-y-0 left-0 flex w-[7.5cqw] items-end justify-center bg-ink/20 pb-[5cqw]">
          <span className="text-[2.6cqw] font-bold tracking-wider">{level}</span>
        </div>

        <div className="absolute inset-0 flex flex-col pt-[7cqw] pr-[8cqw] pb-[6.5cqw] pl-[14cqw]">
          <div className="flex items-center justify-between">
            <Wordmark tone="cover" className="text-[9.5cqw]" />
            <span className="text-[2.7cqw] font-semibold tracking-[0.16em] uppercase opacity-90">
              Book {cover.number}
            </span>
          </div>

          <p className="mt-[10cqw] text-[3.7cqw] font-semibold">
            {level} · {style.name}
          </p>
          <p className="mt-[3cqw] font-display text-[10.2cqw] leading-[1.08] font-semibold tracking-[-0.02em]">
            {cover.lines.map((line) => (
              <TitleLine key={line} line={line} />
            ))}
          </p>

          <div className="flex min-h-0 flex-1 items-center justify-center">
            <WaveformMark seed={cover.seed} className="w-[62cqw] opacity-90" />
          </div>

          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-[1.5cqw] rounded-full bg-white px-[3cqw] py-[1.6cqw] text-[2.8cqw] leading-none font-semibold text-ink">
              <QrCode className="size-[3.4cqw]" strokeWidth={2.2} />
              Includes free QR audio
            </span>
            <span className="text-[2.7cqw] font-semibold tracking-[0.12em] opacity-90">
              {cover.number} / 03
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The three covers fanned out, for the hero and the bundle. */
export function CoverFan({ className }: { className?: string | undefined }) {
  return (
    <div className={cn("relative aspect-[10/7]", className)}>
      <BookCover level="A1" className="absolute top-[9%] left-[4%] w-[36%] -rotate-[9deg]" />
      <BookCover level="A2" className="absolute top-[5%] left-[32%] w-[36%] -rotate-[1.5deg]" />
      <BookCover level="B1" className="absolute top-[13%] right-[4%] w-[36%] rotate-[10deg]" />
    </div>
  );
}
