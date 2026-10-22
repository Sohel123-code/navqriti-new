import { Children, cloneElement, isValidElement, useContext, useEffect, useRef } from "react";
import { MotionPreferenceContext } from "../../animations/MotionPreferenceContext";
import "./text-effects.css";

// Adapted from AliThemes' ScrollRevealText, Soft Words preset. Keep React in
// charge of the markup; only animate word styles so dynamic content stays safe.
function splitWords(children) {
  return Children.map(children, child => {
    if (typeof child === "string" || typeof child === "number") {
      return String(child).split(/(\s+)/).map((word, index) => /^\s*$/.test(word) ? word : <reveal-word key={index}>{word}</reveal-word>);
    }
    if (isValidElement(child) && (typeof child.type === "string" || typeof child.type === "symbol") && child.props.children && !child.props["aria-hidden"]) {
      return cloneElement(child, {}, splitWords(child.props.children));
    }
    return child;
  });
}

export default function ScrollRevealText({ children }) {
  const ref = useRef(null);
  const enabled = useContext(MotionPreferenceContext);
  useEffect(() => {
    const host = ref.current;
    const words = [...host.querySelectorAll("reveal-word")];
    if (!enabled || !words.length) return;
    let frame = 0, visible = true, disposed = false, introStart = null;
    const clamp = value => Math.max(0, Math.min(1, value));
    const apply = progress => words.forEach((word, index) => {
      const delay = words.length > 1 ? index / (words.length - 1) * .4 : 0;
      const p = clamp((progress - delay) / .6);
      word.style.opacity = String(.3 + .7 * p);
      word.style.transform = `translateY(${(1 - p) * 12}px)`;
      word.style.filter = p > .99 ? "none" : `blur(${(1 - p) * 2}px)`;
    });
    const initial = host.getBoundingClientRect();
    // Above-the-fold copy also gets a short entrance when a route first loads.
    const intro = window.scrollY < 16 && initial.top < innerHeight * .7 && initial.bottom > 0;
    function draw(now) {
      frame = 0;
      if (disposed || document.hidden || !visible) return;
      const rect = host.getBoundingClientRect();
      const viewport = innerHeight;
      const entry = clamp((viewport * .96 - rect.top) / (viewport * .31));
      const exit = clamp(rect.bottom / Math.max(40, rect.height));
      let progress = Math.min(entry, exit);
      if (intro && introStart !== false) {
        introStart ??= now;
        const elapsed = clamp((now - introStart) / 650);
        progress = Math.min(progress, 1 - Math.pow(1 - elapsed, 3));
        if (elapsed < 1) schedule(); else introStart = false;
      }
      if (host.closest("a,button")?.contains(document.activeElement)) progress = 1;
      apply(progress);
    }
    function schedule() { if (!frame && !disposed && visible && !document.hidden) frame = requestAnimationFrame(draw); }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) schedule(); }, { rootMargin: "100px" });
    observer.observe(host);
    const resize = new ResizeObserver(schedule); resize.observe(host.parentElement);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    document.addEventListener("navqriti:route-ready", schedule);
    schedule();
    return () => {
      disposed = true; cancelAnimationFrame(frame); observer.disconnect(); resize.disconnect();
      window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule); document.removeEventListener("navqriti:route-ready", schedule);
      words.forEach(word => { word.style.removeProperty("opacity"); word.style.removeProperty("transform"); word.style.removeProperty("filter"); });
    };
  }, [enabled, children]);
  return <reveal-text ref={ref} data-text-reveal>{splitWords(children)}</reveal-text>;
}
