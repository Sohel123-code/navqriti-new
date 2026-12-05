import { useEffect } from "react";

// CSS animations keep ticking offscreen unless paused. Marking sections as they
// leave the viewport saves battery without changing layout or visible output.
export default function useOffscreenPause(pathname) {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observed = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.setAttribute("data-in-view", entry.isIntersecting ? "true" : "false");
        });
      },
      { rootMargin: "120px 0px" },
    );
    const collect = () => {
      document.querySelectorAll("main section, main > div, main > article").forEach((node) => {
        if (observed.has(node)) return;
        observed.add(node);
        observer.observe(node);
      });
    };
    collect();
    // Lazy routes mount after the first pass; route-ready covers later content.
    const timer = window.setTimeout(collect, 900);
    document.addEventListener("navqriti:route-ready", collect);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("navqriti:route-ready", collect);
      observer.disconnect();
      observed.forEach((node) => node.removeAttribute("data-in-view"));
    };
  }, [pathname]);
}
