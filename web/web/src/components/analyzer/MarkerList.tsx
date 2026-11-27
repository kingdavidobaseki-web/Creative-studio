import { useState } from "react";
import { useMarkers } from "../../lib/useMarkers";
import { EVERY_OPTIONS, FPS_OPTIONS, formatPrecise, formatTimecode, frameOf, markerLine, toCsv } from "../../lib/analysis/markers";

type Settings = ReturnType<typeof useMarkers>;

const field = "mt-1 w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-2 text-sm text-white";

export default function MarkerList({ m, onPlay }: { m: Settings; onPlay: (t: number) => void }) {
  const [note, setNote] = useState("");

  const copy = async () => {
    const text = m.markers.map((b, i) => markerLine(i + 1, b.time, m.fps)).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setNote("Copied.");
    } catch {
      setNote("Could not copy. Use Download CSV instead.");
    }
  };

  const download = () => {
    const blob = new Blob([toCsv(m.markers, m.fps)], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "beat-markers.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  };

  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
      <h3 className="text-sm font-semibold text-white">Beat markers for editing</h3>
      <p className="mt-1 text-xs text-zinc-500">
        Beat times are measured. Which beat is &quot;beat 1&quot; is a guess, so change it if the cuts feel off.
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <label className="text-xs text-zinc-400">
          Cut every
          <select className={field} value={m.every} onChange={(e) => m.setEvery(Number(e.target.value))}>
            {EVERY_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs text-zinc-400">
          Beat 1 is
          <select className={field} value={m.start} onChange={(e) => m.setStart(Number(e.target.value))}>
