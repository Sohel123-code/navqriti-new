import { useEffect, useState } from "react";

// Auto-cycle only while the component is on screen and its content is not in use.
export default function useVisibleCycle(ref, enabled, count, delay = 4500) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let visible = false, timer;
    const schedule = () => {
      clearInterval(timer);
      if (visible && !document.hidden) timer = setInterval(() => setActive(value => (value + 1) % count), delay);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }, { threshold: .3 });
    observer.observe(ref.current);
    document.addEventListener("visibilitychange", schedule);
    return () => { clearInterval(timer); observer.disconnect(); document.removeEventListener("visibilitychange", schedule); };
  }, [ref, enabled, count, delay]);
  return [active, setActive];
}
