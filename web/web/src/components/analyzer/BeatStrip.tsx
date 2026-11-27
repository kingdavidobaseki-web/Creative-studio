import { RefObject, useEffect, useState } from "react";
import { Analysis, Beat } from "../../lib/analysis/common";

interface Props {
  analysis: Analysis;
  markers: Beat[];
  audioRef: RefObject<HTMLAudioElement>;
}

const W = 1000;
const WINDOW = 8; // seconds shown at once
const LEAD = 2; // seconds shown before the playhead

// A close-up of the beats around the current spot. It scrolls while the song plays.
export default function BeatStrip({ analysis: a, markers, audioRef }: Props) {
  const [now, setNow] = useState(0);

  useEffect(() => {
    let id = 0;
    const tick = () => {
      if (audioRef.current) setNow(audioRef.current.currentTime);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [audioRef]);

  const from = now - LEAD;
  const x = (t: number) => ((t - from) / WINDOW) * W;
  const visible = (t: number) => t >= from - 0.1 && t <= from + WINDOW + 0.1;
  const flash = markers.some((m) => now >= m.time && now - m.time < 0.12);

  return (
    <div>
      <svg
        viewBox={`0 0 ${W} 130`}
        role="img"
        aria-label="Close-up of beat markers around the current position in the song"
        className="w-full rounded-lg"
        style={{ background: flash ? "#701a75" : "#18181b" }}
      >
        {a.beats.filter((b) => visible(b.time)).map((b, i) => (
          <line key={i} x1={x(b.time)} x2={x(b.time)} y1={70} y2={110} stroke="#52525b" strokeWidth={3} />
        ))}
        {a.drops.filter((d) => visible(d.time)).map((d, i) => (
          <g key={i}>
            <line x1={x(d.time)} x2={x(d.time)} y1={0} y2={130} stroke="#f87171" strokeWidth={5} />
            <text x={x(d.time) + 8} y={124} fill="#fca5a5" fontSize={24}>
              drop
            </text>
          </g>
        ))}
        {markers.map((m, i) => ({ m, n: i + 1 })).filter((p) => visible(p.m.time)).map((p) => (
          <g key={p.n}>
            <line x1={x(p.m.time)} x2={x(p.m.time)} y1={30} y2={115} stroke="#e879f9" strokeWidth={6} />
            <text x={x(p.m.time)} y={22} fill="#f5d0fe" fontSize={26} textAnchor="middle">
              {p.n}
            </text>
          </g>
        ))}
        <line x1={x(now)} x2={x(now)} y1={0} y2={130} stroke="#ffffff" strokeWidth={3} />
      </svg>
      <p className="mt-2 text-xs text-zinc-500">
        Pink numbered lines are your cut markers. Grey lines are the other beats. Red is a possible drop. Press play: the
        strip scrolls with the song and flashes on every marker.
      </p>
    </div>
  );
}
