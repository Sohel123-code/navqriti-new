import ScrollRevealText from "../ui/ScrollRevealText";
import { lazy, Suspense, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import SceneBoundary from "../ui/SceneBoundary";
import useSceneReady from "../../hooks/useSceneReady";
import { journey } from "../../data/offerings";
const WormholeScene = lazy(() => import("../../three/scenes/OfferingWormholeScene"));

export default function DiscoveryWormhole({ motionEnabled }) {
  const ref = useRef(null), progress = useRef(0);
  const ready = useSceneReady(ref);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90px", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", value => { progress.current = Math.max(0, Math.min(1, value)); setActive(Math.min(5, Math.floor(progress.current * 6))); });
  return <section ref={ref} className={`off-wormhole ${!motionEnabled ? "off-wormhole--still" : ""}`} aria-labelledby="off-journey-title"><div className="off-wormhole-stage">
    <div className="off-wormhole-fallback" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} style={{ "--ring": i }} />)}</div>
    {ready && motionEnabled && <SceneBoundary><Suspense fallback={null}><WormholeScene progress={progress} /></Suspense></SceneBoundary>}
    <div className="off-wormhole-shade" />
    <div className="off-wrap off-wormhole-content"><p className="off-eyebrow">FROM DISCOVERY TO IMPACT</p><h2 id="off-journey-title"><ScrollRevealText>Ideas move forward.</ScrollRevealText></h2><div className="off-journey-caption"><span className="off-eyebrow">0{active + 1} / 06</span><h3><ScrollRevealText>{journey[active][0]}</ScrollRevealText></h3><p><ScrollRevealText>{journey[active][1]}</ScrollRevealText></p></div><ol className="off-journey-steps">{journey.map(([title, description], index) => <li key={title} aria-current={active === index ? "step" : undefined}><span>0{index + 1}</span><strong>{title}</strong><small>{description}</small></li>)}</ol><p className="off-journey-note">Tailored to your context, technical feasibility and intended outcomes.</p></div>
  </div></section>;
}
