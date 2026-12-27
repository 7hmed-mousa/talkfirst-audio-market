// Reads /tracks.json, the manifest described by schemas/tracks.schema.json: an object keyed
// by track id whose values carry the scene, the audio URL, the dialogue lines and the
// listening questions. Entries that miss optional details still load; entries without an
// id are skipped.

export type SpeedMode = "clear" | "fast";

export interface DialogueLine {
  speaker: string;
  text: string;
}

export interface TrackQuestion {
  q: string;
  a: string;
}

export interface Track {
  id: string;
  pairId: string | null;
  /** Book title as written in the manifest, e.g. "TalkFirst Book 1". */
  book: string;
  /** CEFR level, e.g. "A1". */
  level: string;
  chapter: number | null;
  /** Zero-padded scene number, e.g. "04". */
  sceneNumber: string;
  sceneTitle: string;
  speedMode: SpeedMode;
  speedLabel: string;
  audioUrl: string;
  qrUrl: string | null;
  durationSec: number | null;
  lines: DialogueLine[];
  questions: TrackQuestion[];
}

type Raw = Record<string, unknown>;

const isRecord = (value: unknown): value is Raw =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function text(value: unknown): string | null {
  if (typeof value === "string") return value.trim() || null;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
}

function positiveNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
}

export const SPEED_NAME: Record<SpeedMode, string> = {
  clear: "Clear Speed",
  fast: "Faster Natural",
};

function parseLines(value: unknown): DialogueLine[] {
  if (!Array.isArray(value)) return [];
  const lines: DialogueLine[] = [];
  for (const item of value) {
    if (!isRecord(item)) continue;
    const line = text(item["text"]);
    if (line) lines.push({ speaker: text(item["speaker"]) ?? "", text: line });
  }
  return lines;
}

function parseQuestions(value: unknown): TrackQuestion[] {
  if (!Array.isArray(value)) return [];
  const questions: TrackQuestion[] = [];
  for (const item of value) {
    if (!isRecord(item)) continue;
    const q = text(item["q"]);
    if (q) questions.push({ q, a: text(item["a"]) ?? "" });
  }
  return questions;
}

function parseTrack(raw: Raw, key: string): Track | null {
  const id = text(raw["id"]) ?? text(key);
  if (!id) return null;
  const speedMode: SpeedMode = raw["speed_mode"] === "fast" ? "fast" : "clear";
  return {
    id,
    pairId: text(raw["pair_id"]),
    book: text(raw["book"]) ?? "",
    level: (text(raw["level"]) ?? "").toUpperCase(),
    chapter: positiveNumber(raw["chapter"]),
    sceneNumber: text(raw["scene_number"]) ?? "",
    sceneTitle: text(raw["scene_title"]) ?? id,
    speedMode,
    speedLabel: text(raw["speed_label"]) ?? SPEED_NAME[speedMode],
    audioUrl: text(raw["audio_url"]) ?? `/audio/${id}.mp3`,
    qrUrl: text(raw["qr_url"]),
    durationSec: positiveNumber(raw["duration_sec"]),
    lines: parseLines(raw["lines"]),
    questions: parseQuestions(raw["questions"]),
  };
}

export function parseTracks(data: unknown): Track[] {
  if (!isRecord(data)) return [];
  const tracks: Track[] = [];
  for (const [key, value] of Object.entries(data)) {
    if (!isRecord(value)) continue;
    const track = parseTrack(value, key);
    if (track) tracks.push(track);
  }
  return tracks;
}

export function findTrack(tracks: Track[], id: string): Track | null {
  const wanted = id.trim().toLowerCase();
  return tracks.find((track) => track.id.toLowerCase() === wanted) ?? null;
}

/** The same scene at the other speed, when the manifest names one that exists. */
export function findPair(tracks: Track[], track: Track): Track | null {
  if (!track.pairId) return null;
  const pair = findTrack(tracks, track.pairId);
  return pair && pair.id !== track.id ? pair : null;
}

/** "TalkFirst Book 1" -> "Book 1"; a title without a number is kept as written. */
export function bookShortName(track: Track): string {
  const number = track.book.match(/(\d+)\s*$/)?.[1];
  return number ? `Book ${number}` : track.book;
}

/** Header pill text, e.g. "Book 1 · Scene 04". */
export function sceneSummary(track: Track): string {
  return [bookShortName(track), track.sceneNumber ? `Scene ${track.sceneNumber}` : ""]
    .filter(Boolean)
    .join(" · ");
}

/** e.g. "a1-04a · Clear Speed". */
export function trackLabel(track: Track): string {
  return `${track.id} · ${track.speedLabel}`;
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
