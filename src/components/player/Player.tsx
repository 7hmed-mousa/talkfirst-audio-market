import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  ChevronDown,
  CircleHelp,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { levelStyle } from "@/components/brand/levels";
import { waveformBars } from "@/components/brand/Waveform";
import { Wordmark } from "@/components/brand/Wordmark";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  findPair,
  findTrack,
  formatTime,
  parseTracks,
  sceneSummary,
  SPEED_NAME,
  trackLabel,
  type SpeedMode,
  type Track,
} from "@/lib/tracks";
import { cn } from "@/lib/utils";

const RATES = [0.75, 1, 1.25];
const SKIP_SECONDS = 5;
const BAR_COUNT = 48;

async function loadTracks(): Promise<Track[]> {
  const response = await fetch("/tracks.json", { headers: { accept: "application/json" } });
  if (!response.ok) throw new Error(`tracks.json answered ${response.status}`);
  return parseTracks(await response.json());
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pt-5">{children}</div>
    </div>
  );
}

function Message({
  title,
  text,
  action,
}: {
  title: string;
  text: string;
  action?: React.ReactNode;
}) {
  return (
    <Shell>
      <Link to="/" aria-label="TalkFirst home" className="self-start">
        <Wordmark className="text-2xl" />
      </Link>
      <div className="flex flex-1 items-center pb-24">
        <div className="w-full rounded-2xl border border-border bg-sand p-7 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-background text-teal ring-1 ring-ink/10">
            <AudioLines className="size-5" aria-hidden="true" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em]">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          <div className="mt-6 flex flex-col items-center gap-3">
            {action}
            <Link
              to="/"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-teal px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-teal-strong focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-hidden"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to TalkFirst
            </Link>
          </div>
        </div>
      </div>
    </Shell>
  );
}

function LoadingState() {
  return (
    <Shell>
      <div role="status" aria-label="Loading track" className="animate-pulse space-y-5">
        <div className="flex items-center justify-between">
          <div className="h-7 w-28 rounded-md bg-sand" />
          <div className="h-6 w-36 rounded-full bg-sand" />
        </div>
        <div className="h-10 w-3/4 rounded-md bg-sand" />
        <div className="h-11 rounded-xl bg-sand" />
        <div className="h-64 rounded-2xl bg-sand" />
        <div className="h-16 rounded-xl bg-sand" />
        <div className="h-16 rounded-xl bg-sand" />
      </div>
    </Shell>
  );
}

/** Clickable, draggable waveform that shows and sets the playback position. */
function Scrubber({
  bars,
  current,
  duration,
  disabled,
  onSeek,
}: {
  bars: number[];
  current: number;
  duration: number;
  disabled: boolean;
  onSeek: (seconds: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const progress = duration > 0 ? Math.min(1, current / duration) : 0;

  const seekFromPointer = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || duration <= 0) return;
    const fraction = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    onSeek(fraction * duration);
  };

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label="Playback position"
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(current)}
      aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
      aria-disabled={disabled}
      onPointerDown={(event) => {
        if (disabled) return;
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        seekFromPointer(event.clientX);
      }}
      onPointerMove={(event) => {
        if (dragging.current) seekFromPointer(event.clientX);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
      onKeyDown={(event) => {
        if (disabled) return;
        const moves: Record<string, number> = {
          ArrowLeft: current - SKIP_SECONDS,
          ArrowDown: current - SKIP_SECONDS,
          ArrowRight: current + SKIP_SECONDS,
          ArrowUp: current + SKIP_SECONDS,
          Home: 0,
          End: duration,
        };
        const target = moves[event.key];
        if (target === undefined) return;
        event.preventDefault();
        onSeek(target);
      }}
      className={cn(
        "flex h-16 touch-none items-center gap-[3px] rounded-lg select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-sand focus-visible:outline-hidden",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
      )}
    >
      {bars.map((height, index) => {
        const played = (index + 0.5) / bars.length <= progress;
        return (
          <span
            key={index}
            aria-hidden="true"
            style={{ height: `${Math.round(height * 100)}%` }}
            className={cn(
              "min-w-0 flex-1 rounded-full transition-colors duration-150",
              played ? "bg-teal" : "bg-ink/20",
            )}
          />
        );
      })}
    </div>
  );
}

function ListeningCheck({ track }: { track: Track }) {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  if (track.questions.length === 0) return null;

  return (
    <section aria-labelledby="listening-check" className="mt-9">
      <h2 id="listening-check" className="font-display text-2xl font-semibold tracking-[-0.02em]">
        Listening Check
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">Listen first. Then check your answers.</p>
      <ul className="mt-4 space-y-2.5">
        {track.questions.map((question, index) => {
          const isOpen = open[index] === true;
          const panelId = `answer-${index}`;
          return (
            <li key={index} className="overflow-hidden rounded-xl border border-border bg-card">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen((current) => ({ ...current, [index]: !isOpen }))}
                className="grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-sand/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden focus-visible:ring-inset"
              >
                <span className="flex size-8 items-center justify-center rounded-lg bg-teal-soft text-teal">
                  <CircleHelp className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm leading-snug font-semibold">{question.q}</span>
                  <span className="mt-0.5 block text-xs font-semibold text-teal">
                    {isOpen ? "Hide answer" : "Show answer"}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-4 text-muted-foreground transition-transform duration-200",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
              {isOpen ? (
                <p
                  id={panelId}
                  className="border-t border-border bg-sand/60 px-4 py-3.5 pl-[3.75rem] text-sm leading-relaxed"
                >
                  {question.a || "No answer has been added for this question yet."}
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function ScriptDialog({
  track,
  open,
  onOpenChange,
}: {
  track: Track;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] w-[calc(100%-2rem)] max-w-md gap-0 overflow-hidden rounded-2xl border-border bg-background p-0 sm:rounded-2xl">
        <DialogHeader className="space-y-1 border-b border-border px-6 py-5 text-left">
          <p className="eyebrow text-teal">Script</p>
          <DialogTitle className="font-display text-2xl font-semibold tracking-[-0.02em]">
            {track.sceneTitle}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            {trackLabel(track)}
          </DialogDescription>
        </DialogHeader>
        <ol className="max-h-[60vh] space-y-4 overflow-y-auto px-6 py-5">
          {track.lines.map((line, index) => (
            <li key={index}>
              {line.speaker ? (
                <p className="eyebrow text-[0.625rem] text-teal">{line.speaker}</p>
              ) : null}
              <p className="mt-0.5 text-[0.9375rem] leading-relaxed">{line.text}</p>
            </li>
          ))}
        </ol>
      </DialogContent>
    </Dialog>
  );
}

function TrackPlayer({ track, pair }: { track: Track; pair: Track | null }) {
  const navigate = useNavigate();
  const audioRef = useRef<HTMLAudioElement>(null);
  const resumeRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [mediaDuration, setMediaDuration] = useState<number | null>(null);
  const [rate, setRate] = useState(1);
  const [unavailable, setUnavailable] = useState(false);
  const [scriptOpen, setScriptOpen] = useState(false);

  const style = levelStyle(track.level);
  const duration = mediaDuration ?? track.durationSec ?? 0;
  // Both speeds of a scene share one shape, so switching does not reshuffle the bars.
  const bars = useMemo(() => {
    const scene = `${track.level}${track.sceneNumber}${track.sceneTitle}`;
    let seed = 0;
    for (let i = 0; i < scene.length; i += 1) seed = (seed * 31 + scene.charCodeAt(i)) % 997;
    return waveformBars(BAR_COUNT, seed / 100);
  }, [track.level, track.sceneNumber, track.sceneTitle]);

  // A new track starts from the beginning; it keeps playing if the last one was.
  useEffect(() => {
    const audio = audioRef.current;
    setCurrent(0);
    setMediaDuration(null);
    setUnavailable(false);
    setScriptOpen(false);
    if (!audio) return;
    audio.load();
    if (resumeRef.current) {
      resumeRef.current = false;
      audio.play().catch(() => setPlaying(false));
    }
  }, [track.id]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.defaultPlaybackRate = rate;
    audio.playbackRate = rate;
  }, [rate, track.id]);

  useEffect(() => {
    document.title = `${track.sceneTitle} · ${track.speedLabel} — TalkFirst`;
  }, [track.sceneTitle, track.speedLabel]);

  const seek = useCallback(
    (seconds: number) => {
      const audio = audioRef.current;
      if (!audio || duration <= 0) return;
      const target = Math.min(duration, Math.max(0, seconds));
      audio.currentTime = target;
      setCurrent(target);
    },
    [duration],
  );

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio || unavailable) return;
    if (audio.paused) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  };

  const switchTo = (target: Track) => {
    resumeRef.current = playing;
    void navigate({ to: "/", search: { t: target.id }, resetScroll: false });
  };

  const modes: SpeedMode[] = ["clear", "fast"];

  return (
    <Shell>
      <audio
        ref={audioRef}
        src={track.audioUrl}
        preload="metadata"
        onLoadedMetadata={(event) => {
          const value = event.currentTarget.duration;
          if (Number.isFinite(value) && value > 0) setMediaDuration(value);
        }}
        onDurationChange={(event) => {
          const value = event.currentTarget.duration;
          if (Number.isFinite(value) && value > 0) setMediaDuration(value);
        }}
        onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => {
          setUnavailable(true);
          setPlaying(false);
        }}
      />

      <header className="flex items-center justify-between gap-3">
        <Link to="/" aria-label="TalkFirst home" className="shrink-0">
          <Wordmark className="text-2xl" />
        </Link>
        <span
          className={cn(
            "inline-flex min-w-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.625rem] leading-none font-bold tracking-wider uppercase",
            style.soft,
            style.text,
          )}
        >
          <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", style.solid)} />
          <span className="shrink-0">{track.level}</span>
          <span aria-hidden="true" className="opacity-40">
            |
          </span>
          <span className="truncate">{sceneSummary(track)}</span>
        </span>
      </header>

      <main className="flex-1 pb-28">
        <p className="eyebrow mt-7 flex items-center gap-2 text-[0.625rem] text-teal">
          <AudioLines className="size-3.5" aria-hidden="true" />
          QR Audio Companion
        </p>
        <h1 className="mt-2 font-display text-[2.125rem] leading-[1.08] font-semibold tracking-[-0.025em] text-balance">
          {track.sceneTitle}
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground" data-testid="track-label">
          {trackLabel(track)}
        </p>

        <div
          role="group"
          aria-label="Audio speed"
          className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-border bg-sand p-1"
        >
          {modes.map((mode) => {
            const active = track.speedMode === mode;
            const target = active ? track : pair?.speedMode === mode ? pair : null;
            return (
              <button
                key={mode}
                type="button"
                aria-pressed={active}
                disabled={!target}
                onClick={() => {
                  if (target && !active) switchTo(target);
                }}
                className={cn(
                  "h-10 cursor-pointer rounded-lg text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-40",
                  active
                    ? "bg-teal text-primary-foreground shadow-sm"
                    : "text-ink hover:bg-background",
                )}
              >
                {SPEED_NAME[mode]}
              </button>
            );
          })}
        </div>

        <section
          aria-label="Audio player"
          className="mt-4 rounded-2xl border border-border bg-sand p-5"
        >
          <div className="flex items-center justify-between">
            <p className={cn("eyebrow flex items-center gap-1.5 text-[0.625rem]", style.text)}>
              <span aria-hidden="true" className={cn("size-1.5 rounded-full", style.solid)} />
              {[track.level, style.name].filter(Boolean).join(" · ")}
            </p>
            {track.sceneNumber ? (
              <p className={cn("eyebrow text-[0.625rem]", style.text)}>Scene {track.sceneNumber}</p>
            ) : null}
          </div>

          <div className="mt-4">
            <Scrubber
              bars={bars}
              current={current}
              duration={duration}
              disabled={unavailable || duration <= 0}
              onSeek={seek}
            />
            <div className="mt-2 flex justify-between text-xs font-semibold text-muted-foreground tabular-nums">
              <span data-testid="time-current">{formatTime(current)}</span>
              <span data-testid="time-total">{formatTime(duration)}</span>
            </div>
          </div>

          {unavailable ? (
            <p
              role="alert"
              className="mt-3 rounded-lg bg-background px-3 py-2.5 text-center text-xs font-medium text-destructive ring-1 ring-destructive/25"
            >
              This audio isn't available right now. Please try again in a moment.
            </p>
          ) : null}

          <div className="mt-4 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => seek(current - SKIP_SECONDS)}
              disabled={unavailable}
              aria-label="Back 5 seconds"
              className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-full border border-ink/15 bg-background px-3 text-xs font-bold transition-colors hover:border-teal hover:text-teal focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              -5s
            </button>
            <button
              type="button"
              onClick={togglePlay}
              disabled={unavailable}
              aria-label={playing ? "Pause" : "Play"}
              className="flex size-16 cursor-pointer items-center justify-center rounded-full bg-teal text-primary-foreground shadow-card transition-[background-color,transform] hover:bg-teal-strong focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sand focus-visible:outline-hidden active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {playing ? (
                <Pause className="size-6 fill-current" aria-hidden="true" />
              ) : (
                <Play className="size-6 translate-x-0.5 fill-current" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => seek(current + SKIP_SECONDS)}
              disabled={unavailable}
              aria-label="Forward 5 seconds"
              className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-full border border-ink/15 bg-background px-3 text-xs font-bold transition-colors hover:border-teal hover:text-teal focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-40"
            >
              +5s
              <RotateCw className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
            <p className="eyebrow text-[0.625rem] text-muted-foreground">Playback speed</p>
            <div role="group" aria-label="Playback speed" className="flex gap-1.5">
              {RATES.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={rate === option}
                  onClick={() => setRate(option)}
                  className={cn(
                    "h-8 min-w-12 cursor-pointer rounded-full px-2.5 text-xs font-bold tabular-nums transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:outline-hidden",
                    rate === option
                      ? "bg-teal text-primary-foreground"
                      : "border border-ink/15 bg-background hover:border-teal hover:text-teal",
                  )}
                >
                  {option}x
                </button>
              ))}
            </div>
          </div>
        </section>

        <ListeningCheck key={track.id} track={track} />

        <div className="mt-8 flex items-center justify-between border-t border-border pt-5 text-sm font-semibold text-teal">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-sm hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Book
          </Link>
          {track.lines.length > 0 ? (
            <button
              type="button"
              onClick={() => setScriptOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              View Script
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </main>

      {pair ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/90 backdrop-blur-md">
          <div className="mx-auto w-full max-w-md px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={() => switchTo(pair)}
              className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-teal text-sm font-semibold text-primary-foreground transition-colors hover:bg-teal-strong focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-hidden"
            >
              {pair.speedMode === "fast" ? (
                <>
                  Switch to Faster Speed
                  <ArrowRight className="size-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back to Clear Speed
                </>
              )}
            </button>
          </div>
        </div>
      ) : null}

      <ScriptDialog track={track} open={scriptOpen} onOpenChange={setScriptOpen} />
    </Shell>
  );
}

/** Mobile-first QR audio player shown when the URL carries ?t=<track id>. */
export function Player({ trackId }: { trackId: string }) {
  const tracksQuery = useQuery({
    queryKey: ["tracks"],
    queryFn: loadTracks,
    staleTime: 5 * 60 * 1000,
  });

  if (tracksQuery.isPending) return <LoadingState />;

  if (tracksQuery.isError) {
    return (
      <Message
        title="We couldn't load the audio"
        text="Check your connection and try again."
        action={
          <button
            type="button"
            onClick={() => void tracksQuery.refetch()}
            className="inline-flex h-11 cursor-pointer items-center rounded-lg border border-ink/15 bg-background px-5 text-sm font-semibold transition-colors hover:border-teal hover:text-teal focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            Try again
          </button>
        }
      />
    );
  }

  const track = findTrack(tracksQuery.data, trackId);
  if (!track) {
    return (
      <Message
        title="Track not found"
        text="This QR code doesn't match a track we have. Scan the code again, or head back to the books."
      />
    );
  }

  return <TrackPlayer track={track} pair={findPair(tracksQuery.data, track)} />;
}
