import { useMarkers } from "../../lib/useMarkers";
import { EVERY_OPTIONS, FPS_OPTIONS } from "../../lib/analysis/markers";

type Settings = ReturnType<typeof useMarkers>;

const field = "mt-1 w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-2 text-sm text-white";

export default function MarkerControls({ m }: { m: Settings }) {
  return (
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
          {[0, 1, 2, 3].map((i) => (
            <option key={i} value={i}>{`Beat ${i + 1}`}</option>
          ))}
        </select>
      </label>
      <label className="text-xs text-zinc-400">
        Video frame rate
        <select className={field} value={m.fps} onChange={(e) => m.setFps(Number(e.target.value))}>
          {FPS_OPTIONS.map((f) => (
            <option key={f} value={f}>{`${f} fps`}</option>
          ))}
        </select>
      </label>
    </div>
  );
                                                                                     }
