import { useEffect, useState } from "react";
import { useMotion } from "../../../context/MotionContext";

/**
 * Steps through a demo's stages on its own, once, until the visitor takes over.
 *
 * `durations` holds the milliseconds spent on every stage but the last, which
 * stays. Keep it outside the component: a new array restarts the timer.
 */
export const useStagedPlayback = (durations: number[]) => {
  const { motion } = useMotion();
  const lastStage = durations.length + 1;
  const reduced = motion === "reduced";

  const [stage, setStage] = useState(reduced ? lastStage : 1);
  const [playing, setPlaying] = useState(!reduced);

  useEffect(() => {
    if (!playing || stage >= durations.length + 1) return;
    const timer = window.setTimeout(
      () => setStage((current) => current + 1),
      durations[stage - 1]
    );
    return () => window.clearTimeout(timer);
  }, [playing, stage, durations]);

  return {
    stage,
    lastStage,
    pause: () => setPlaying(false),
    goTo: (next: number) => {
      setPlaying(false);
      setStage(next);
    },
    replay: () => {
      setPlaying(!reduced);
      setStage(reduced ? lastStage : 1);
    },
  };
};
