import { useState } from "react";
import { useMarkers } from "../../lib/useMarkers";
import MarkerControls from "./MarkerControls";
import { formatPrecise, formatTimecode, frameOf, markerLine, toCsv } from "../../lib/analysis/markers";

type Settings = ReturnType<typeof useMarkers>;

const btn = "rounded-md bg-zinc-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-700";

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
      <MarkerControls m={m} />
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-sm text-zinc-300">{m.markers.length} markers</span>
        <button type="button" onClick={copy} className={btn}>
          Copy list
        </button>
        <button type="button" onClick={download} className={btn}>
          Download CSV
        </button>
        {note && <span className="text-xs text-zinc-400">{note}</span>}
      </div>
      <ul className="mt-3 max-h-80 overflow-y-auto">
        {m.markers.map((b, i) => (
          <li key={i} className="flex items-center gap-3 border-b border-zinc-800 py-2 last:border-0">
            <button type="button" onClick={() => onPlay(b.time)} aria-label={`Preview marker ${i + 1}`} className={`w-24 shrink-0 ${btn}`}>
              ▶ {formatPrecise(b.time)}
            </button>
            <span className="text-xs text-zinc-400">
              #{i + 1} · frame {frameOf(b.time, m.fps)} · {formatTimecode(b.time, m.fps)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
    }
