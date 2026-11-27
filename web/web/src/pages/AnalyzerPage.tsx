import { Link } from "react-router-dom";
import UploadZone from "../components/UploadZone";
import BeatStrip from "../components/analyzer/BeatStrip";
import MarkerList from "../components/analyzer/MarkerList";
import Timeline from "../components/analyzer/Timeline";
import EventList from "../components/analyzer/EventList";
import Summary from "../components/analyzer/Summary";
import { AUDIO_EXT, Tool, studios } from "../lib/tools";
import { useHealth } from "../lib/useHealth";
import { useAnalyzer } from "../lib/useAnalyzer";
import { usePlayer } from "../lib/usePlayer";
import { useMarkers } from "../lib/useMarkers";

export default function AnalyzerPage({ tool }: { tool: Tool }) {
  const studio = studios[tool.studio];
  const { data } = useHealth();
  const an = useAnalyzer();
  const pl = usePlayer(an.file);
  const mk = useMarkers(an.result);
  const pct = Math.round(an.progress * 100);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-sm text-zinc-500">
          <Link to={studio.path} className="hover:text-white">
            {studio.name}
          </Link>{" "}
          / {tool.name}
        </p>
        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">{tool.name}</h1>
        <p className="mt-2 text-zinc-400">{tool.blurb}</p>
        <p className="mt-2 text-xs text-zinc-500">Your song is analysed inside your browser. It is not uploaded anywhere.</p>
      </div>

      <UploadZone accept={AUDIO_EXT} maxMb={data?.limits.maxAudioMb ?? 50} label="Choose a song to analyse" onFile={an.pick} />

      <button
        type="button"
        disabled={!an.file || an.status === "working"}
        onClick={an.run}
        className="w-full rounded-md bg-fuchsia-500 px-4 py-3 text-sm font-semibold text-zinc-950 hover:bg-fuchsia-400 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
      >
        {an.status === "working" ? "Analysing..." : "Analyse track"}
      </button>

      {an.status === "working" && (
        <div>
          <p className="mb-2 text-sm text-zinc-400">{an.stage}</p>
          <div className="h-2 overflow-hidden rounded bg-zinc-800" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full bg-fuchsia-500 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
      )}

      {an.error && (
        <p role="alert" className="text-sm text-red-400">
          {an.error}
        </p>
      )}

      {pl.url && <audio ref={pl.audioRef} controls src={pl.url} className="w-full" onTimeUpdate={(e) => pl.setTime(e.currentTarget.currentTime)} />}

      {an.result && (
        <div className="space-y-6">
          <BeatStrip analysis={an.result} markers={mk.markers} audioRef={pl.audioRef} />
          <Summary analysis={an.result} onExport={an.download} />
          <MarkerList m={mk} onPlay={pl.preview} />
          <Timeline analysis={an.result} markers={mk.markers} currentTime={pl.time} onSeek={pl.seek} />
          <EventList analysis={an.result} onPlay={pl.preview} />
          <p className="text-xs text-zinc-500">
            Measured: tempo and beat times. Estimated: sections, buildups, drops and cut ideas. Treat estimates as a
            starting point and check them by ear.
          </p>
        </div>
      )}
    </div>
  );
        }
