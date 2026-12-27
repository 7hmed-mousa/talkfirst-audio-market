import { cn } from "@/lib/utils";

type Tone = "default" | "reversed" | "cover";

const TONES: Record<Tone, { talk: string; first: string; dot: string }> = {
  default: { talk: "text-ink", first: "text-teal", dot: "bg-ochre" },
  reversed: { talk: "text-white", first: "text-mint", dot: "bg-ochre" },
  cover: { talk: "text-white", first: "text-white", dot: "bg-white" },
};

/** TalkFirst wordmark: upright "Talk", italic "First", and a solid dot on the "i". */
export function Wordmark({ tone = "default", className }: { tone?: Tone; className?: string }) {
  const colors = TONES[tone];
  return (
    <span
      role="img"
      aria-label="TalkFirst"
      className={cn(
        "inline-flex items-baseline font-display font-bold leading-none tracking-[-0.03em] whitespace-nowrap",
        className,
      )}
    >
      <span aria-hidden="true" className={colors.talk}>
        Talk
      </span>
      <span aria-hidden="true" className={cn("italic", colors.first)}>
        F
        <span className="relative">
          {"\u0131"}
          <span
            className={cn(
              "absolute top-[0.19em] left-[64%] size-[0.17em] -translate-x-1/2 rounded-full",
              colors.dot,
            )}
          />
        </span>
        rst
      </span>
    </span>
  );
}
