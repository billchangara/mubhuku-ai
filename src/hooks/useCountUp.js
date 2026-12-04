import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";

export function useCountUp(target, duration = 0.8) {
  const [display, setDisplay] = useState(0);
  const prevRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") {
      setDisplay(target);
      return;
    }

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduce) {
      setDisplay(target);
      prevRef.current = target;
      return;
    }

    const from = prevRef.current;
    const controls = animate(from, target, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => {
        setDisplay(v);
        prevRef.current = v;
      },
    });

    return () => controls.stop();
  }, [target, duration]);

  return display;
}