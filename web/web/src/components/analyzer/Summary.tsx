import { Analysis, confidenceLabel, formatTime } from "../../lib/analysis/common";

export default function Summary({ analysis: a, onExport }: { analysis: Analysis; onExport: () => void }) {
  const unsure = a.bpmConfidence < 0.4;
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
      <p className="text-xs text-zinc-500">Tempo (measured from the audio)</p>
      <p className="mt-1 text-4xl font-bold text-white">
        {a.bpm} <span className="text-lg font-medium text-zinc-400">BPM</span>
      </p>
      <p className="mt-2 text-sm text-zinc-400">
        Length {formatTime(a.duration)} · {a.beats.length} beats found · tempo certainty (rough):{" "}
        {confidenceLabel(a.bpmConfidence)}
      </p>
      {a.bpmAlternatives.length > 0 && (
        <p className="mt-2 text-sm text-zinc-400">
          {unsure ? "Not sure about this one. " : ""}Tempo detectors sometimes land on a related speed. Other possible
          tempos: {a.bpmAlternatives.map((v) => v.toFixed(1)).join(", ")} BPM.
        </p>
      )}
      <button
        type="button"
        onClick={onExport}
        className="mt-4 rounded-md bg-fuchsia-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-fuchsia-400"
      >
        Download timestamps (JSON)
      </button>
    </section>
  );
      }
