import ScrollRevealText from "../ui/ScrollRevealText";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import SceneBoundary from "../ui/SceneBoundary";
import useSceneReady from "../../hooks/useSceneReady";
import { journey } from "../../data/offerings";
const WormholeScene = lazy(() => import("../../three/scenes/OfferingWormholeScene"));

export default function DiscoveryWormhole({ motionEnabled }) {
  const ref = useRef(null), progress = useRef(0);
  const ready = useSceneReady(ref);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const section = ref.current;
    let frame = 0;
    let visible = false;
    let start = 0;
    let distance = 1;
    let previous = -1;
    const update = () => {
      frame = 0;
      const value = Math.max(0, Math.min(1, (window.scrollY - start) / distance));
      progress.current = value;
      const next = Math.min(journey.length - 1, Math.floor(value * journey.length));
      if (next !== previous) { previous = next; setActive(next); }
    };
    const schedule = () => { if (visible && !frame) frame = requestAnimationFrame(update); };
    const measure = () => {
      const bounds = section.getBoundingClientRect();
      start = bounds.top + window.scrollY - 90;
      distance = Math.max(1, bounds.height - window.innerHeight + 90);
      schedule();
    };
    // No animation runtime or continuous frame loop is needed to track six
    // stages. Cache geometry; only update the visible section on native scroll.
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) measure();
    }, { rootMargin: "100px" });
    const resize = new ResizeObserver(measure);
    intersection.observe(section);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, []);
  return <section ref={ref} className={`off-wormhole ${!motionEnabled ? "off-wormhole--still" : ""}`} aria-labelledby="off-journey-title"><div className="off-wormhole-stage">
    <div className="off-wormhole-fallback" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} style={{ "--ring": i }} />)}</div>
    {ready && motionEnabled && <SceneBoundary><Suspense fallback={null}><WormholeScene progress={progress} /></Suspense></SceneBoundary>}
    <div className="off-wormhole-shade" />
    <div className="off-wrap off-wormhole-content"><p className="off-eyebrow">FROM DISCOVERY TO IMPACT</p><h2 id="off-journey-title"><ScrollRevealText>Ideas move forward.</ScrollRevealText></h2><div className="off-journey-caption"><span className="off-eyebrow">0{active + 1} / 06</span><h3><ScrollRevealText>{journey[active][0]}</ScrollRevealText></h3><p><ScrollRevealText>{journey[active][1]}</ScrollRevealText></p></div><ol className="off-journey-steps">{journey.map(([title, description], index) => <li key={title} aria-current={active === index ? "step" : undefined}><span>0{index + 1}</span><strong>{title}</strong><small>{description}</small></li>)}</ol><p className="off-journey-note">Tailored to your context, technical feasibility and intended outcomes.</p></div>
  </div></section>;
}
