import { useEffect, useState } from "react";
import { Analysis, Beat } from "./analysis/common";
import { guessStartBeat, pickMarkers } from "./analysis/markers";

// The cut markers the person has chosen: how often, where bar 1 starts, video frame rate.
export function useMarkers(analysis: Analysis | null) {
  const [every, setEvery] = useState(4);
  const [start, setStart] = useState(0);
  const [fps, setFps] = useState(30);

  // New song: make a first guess at which beat is beat 1.
  useEffect(() => {
    if (analysis) setStart(guessStartBeat(analysis.beats));
  }, [analysis]);

  const markers: Beat[] = analysis ? pickMarkers(analysis.beats, every, start) : [];
  return { every, setEvery, start, setStart, fps, setFps, markers };
}
