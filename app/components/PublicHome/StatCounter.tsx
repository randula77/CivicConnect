"use client";

import { useEffect, useState } from "react";

type StatCounterProps = {
  target: number;
  duration?: number;
};

export default function StatCounter({ target, duration = 1200 }: StatCounterProps) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame: number;
    const start = performance.now();

    function update(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) frame = requestAnimationFrame(update);
    }

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return <>{value.toLocaleString("en-US")}</>;
}