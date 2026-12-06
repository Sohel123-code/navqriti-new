import { useEffect, useRef, useState } from "react";

export default function useAutoCycle(ref, count, enabled, interval = 4500, threshold = 0.25) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const restart = useRef(null);
  useEffect(() => {
    if (!enabled || paused) return;
    let timer;
    let visible = false;
    const sync = () => {
      clearInterval(timer);
      if (visible && !document.hidden)
        timer = setInterval(
          () => setActive((value) => (value + 1) % count),
          interval,
        );
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= threshold;
        sync();
      },
      { threshold },
    );
    observer.observe(ref.current);
    restart.current = sync;
    document.addEventListener("visibilitychange", sync);
    return () => {
      restart.current = null;
      clearInterval(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [ref, count, enabled, interval, paused, threshold]);
  return {
    active,
    setActive: index => {
      setActive(index);
      restart.current?.();
    },
    paused,
    setPaused,
    toggle: () => setPaused((value) => !value),
  };
}
