import { describe, expect, it } from "vitest";

import {
  findPair,
  findTrack,
  formatTime,
  parseTracks,
  sceneSummary,
  trackLabel,
} from "@/lib/tracks";

const manifest = {
  "a1-04a": {
    id: "a1-04a",
    pair_id: "a1-04b",
    book: "TalkFirst Book 1",
    level: "A1",
    chapter: 1,
    scene_number: "04",
    scene_title: "Wake-Up Routine",
    speed_mode: "clear",
    speed_label: "Clear Speed",
    audio_url: "/audio/a1-04a.mp3",
    qr_url: "/qr_codes/a1-04a.svg",
    duration_sec: 30.04,
    lines: [{ speaker: "Salma", text: "Good morning!" }],
    questions: [{ q: "What time does she wake up?", a: "At six thirty." }],
  },
  "a1-04b": {
    id: "a1-04b",
    pair_id: "a1-04a",
    book: "TalkFirst Book 1",
    level: "A1",
    chapter: 1,
    scene_number: "04",
    scene_title: "Wake-Up Routine",
    speed_mode: "fast",
    speed_label: "Faster Natural",
    audio_url: "/audio/a1-04b.mp3",
    qr_url: "/qr_codes/a1-04b.svg",
    duration_sec: 20.16,
    lines: [{ speaker: "Salma", text: "Good morning!" }],
    questions: [{ q: "What time does she wake up?", a: "At six thirty." }],
  },
  "b1-02a": {
    id: "b1-02a",
    pair_id: null,
    book: "TalkFirst Book 3",
    level: "B1",
    scene_number: "02",
    scene_title: "A Late Delivery",
    speed_mode: "clear",
  },
};

describe("tracks.json manifest", () => {
  const tracks = parseTracks(manifest);

  it("reads a track keyed by its id", () => {
    expect(findTrack(tracks, "a1-04a")).toMatchObject({
      sceneTitle: "Wake-Up Routine",
      level: "A1",
      speedMode: "clear",
      audioUrl: "/audio/a1-04a.mp3",
      durationSec: 30.04,
      lines: [{ speaker: "Salma", text: "Good morning!" }],
      questions: [{ q: "What time does she wake up?", a: "At six thirty." }],
    });
  });

  it("returns null for a track id that is not in the manifest", () => {
    expect(findTrack(tracks, "zz-99")).toBeNull();
    expect(parseTracks(null)).toEqual([]);
  });

  it("pairs the clear and fast versions through pair_id", () => {
    const clear = findTrack(tracks, "a1-04a");
    const unpaired = findTrack(tracks, "b1-02a");

    expect(clear && findPair(tracks, clear)?.id).toBe("a1-04b");
    expect(unpaired && findPair(tracks, unpaired)).toBeNull();
  });

  it("falls back to /audio/<id>.mp3 and no script when the entry leaves them out", () => {
    expect(findTrack(tracks, "b1-02a")).toMatchObject({
      audioUrl: "/audio/b1-02a.mp3",
      lines: [],
      questions: [],
    });
  });

  it("labels the track and its scene", () => {
    const clear = findTrack(tracks, "a1-04a");

    expect(clear && trackLabel(clear)).toBe("a1-04a · Clear Speed");
    expect(clear && sceneSummary(clear)).toBe("Book 1 · Scene 04");
  });

  it("formats seconds as mm:ss", () => {
    expect(formatTime(83.9)).toBe("01:23");
    expect(formatTime(Number.NaN)).toBe("00:00");
  });
});
