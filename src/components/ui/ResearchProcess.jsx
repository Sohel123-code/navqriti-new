import { useRef, useState } from "react";
import { MotionConfig, motion as Motion } from "framer-motion";
import { Pause, Play, ArrowRight } from "lucide-react";
import { researchPathway } from "../../data/researchContent";
import useVisibleCycle from "../../hooks/useVisibleCycle";

export default function ResearchProcess({ motionEnabled }) {
  const ref = useRef(null);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useVisibleCycle(ref, motionEnabled && !paused && !focused, researchPathway.length);
  return <MotionConfig reducedMotion={motionEnabled ? "never" : "always"}><div ref={ref} className="research-process" onPointerDownCapture={() => setFocused(false)} onKeyDownCapture={() => setFocused(true)} onFocusCapture={event => setFocused(event.target.matches(":focus-visible"))} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div className="research-process-top"><span className="quantum-eyebrow">RESEARCH → IMPACT</span>{motionEnabled && <button aria-label={paused ? "Play research process" : "Pause research process"} onClick={() => setPaused(value => !value)}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>}</div>
    <ol className="research-process-steps">{researchPathway.map(([title], index) => <li key={title}><button aria-pressed={active === index} onClick={() => setActive(index)}><span>0{index + 1}</span>{title}</button>{index < 5 && <ArrowRight size={12} aria-hidden="true" />}</li>)}</ol>
    <div className="research-process-caption"><span className="research-process-number" aria-hidden="true">0{active + 1}</span><Motion.div key={active} initial={{ opacity: motionEnabled ? 0 : 1, y: motionEnabled ? 12 : 0 }} animate={{ opacity: 1, y: 0 }}><h3>{researchPathway[active][0]}.</h3><p>{researchPathway[active][1]}</p></Motion.div></div>
  </div></MotionConfig>;
}
