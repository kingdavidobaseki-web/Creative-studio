import { Beat } from "./common";

export const EVERY_OPTIONS = [
  { value: 1, label: "Every beat" },
  { value: 2, label: "Every 2 beats" },
  { value: 4, label: "Every bar (4 beats)" },
  { value: 8, label: "Every 2 bars (8 beats)" },
];

export const FPS_OPTIONS = [24, 25, 30, 60];

// Which of the four beat positions is probably "beat 1"? Guess: the one with the strongest hits.
export function guessStartBeat(beats: Beat[]): number {
  const sums = [0, 0, 0, 0];
  beats.forEach((b, i) => {
    sums[i % 4] += b.strength;
  });
  return sums.indexOf(Math.max(...sums));
}

// Pick every Nth beat, counting from the chosen start beat (0 to 3).
export function pickMarkers(beats: Beat[], every: number, start: number): Beat[] {
  return beats.filter((_, i) => (((i - start) % every) + every) % every === 0);
}

// 00:12.43
export function formatPrecise(t: number): string {
  const cs = Math.round(Math.max(0, t) * 100);
  const m = Math.floor(cs / 6000);
  const s = (cs % 6000) / 100;
  return `${String(m).padStart(2, "0")}:${s.toFixed(2).padStart(5, "0")}`;
}

export const frameOf = (t: number, fps: number): number => Math.round(t * fps);

// 00:12:13 (minutes:seconds:frames)
export function formatTimecode(t: number, fps: number): string {
  const frames = frameOf(t, fps);
  const total = Math.floor(frames / fps);
  const two = (n: number) => String(n).padStart(2, "0");
  return `${two(Math.floor(total / 60))}:${two(total % 60)}:${two(frames % fps)}`;
}

export function markerLine(n: number, t: number, fps: number): string {
  return `${n}. ${formatPrecise(t)} (frame ${frameOf(t, fps)}, timecode ${formatTimecode(t, fps)})`;
}

export function toCsv(markers: Beat[], fps: number): string {
  const rows = markers.map((m, i) => `${i + 1},${m.time.toFixed(3)},${formatTimecode(m.time, fps)},${frameOf(m.time, fps)}`);
  return ["number,seconds,timecode,frame", ...rows].join("\n");
}
