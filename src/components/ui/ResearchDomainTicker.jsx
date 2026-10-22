import { useRef, useState } from "react";
import { motion as Motion } from "framer-motion";
import { ArrowUpRight, Pause, Play, TrendingUp, Lightbulb, Workflow, FileText, Search, Bot, Atom, Network, FlaskConical, Cpu, Boxes } from "lucide-react";
import { researchDomains } from "../../data/researchContent";
import useVisibleCycle from "../../hooks/useVisibleCycle";

const capabilityIcons = { predict: TrendingUp, decide: Lightbulb, automate: Workflow, create: FileText, search: Search, agent: Bot, quantum: Atom, hybrid: Network, test: FlaskConical, engineer: Cpu, prototype: Boxes };

// Local React/Framer Motion adaptation of the supplied Interactive Ticker Link:
// compact moving image/title pairs and edge masks; hovering does not alter the ticker.
export default function ResearchDomainTicker({ motionEnabled }) {
  const ref = useRef(null);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const running = motionEnabled && !paused && !focused && !detailsOpen;
  const [active, setActive] = useVisibleCycle(ref, running, researchDomains.length, 5000);
  const domain = researchDomains[active];
  const select = index => { setActive(index); setDetailsOpen(false); };
  const onKeyDown = (event, index) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? 3 : (index + (event.key === "ArrowRight" ? 1 : 3)) % 4;
    select(next); ref.current.querySelector(`#research-domain-tab-${next}`)?.focus();
  };
  return <div className="research-domain-explorer" ref={ref} data-running={running}
    onPointerDownCapture={() => setFocused(false)} onKeyDownCapture={() => setFocused(true)} onFocusCapture={event => setFocused(event.target.matches(":focus-visible"))} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div className="research-ticker">
      <div className="research-ticker-track" aria-hidden="true">{[0, 1].map(copy => <div className="research-ticker-group" key={copy}>{researchDomains.map((item, index) => <button key={item.name} tabIndex={-1} onClick={() => select(index)}><img src={item.image} alt="" width="210" height="150" /><span>{item.name}</span><ArrowUpRight /></button>)}</div>)}</div>
    </div>
    <div className="research-domain-navigation"><div className="research-domain-tabs" role="tablist" aria-label="Research domains">{researchDomains.map((item, index) => <button role="tab" key={item.name} id={`research-domain-tab-${index}`} aria-selected={active === index} aria-controls="research-domain-panel" tabIndex={active === index ? 0 : -1} onClick={() => select(index)} onKeyDown={event => onKeyDown(event, index)}><span>0{index + 1}</span>{item.name}</button>)}</div>{motionEnabled && <button className="research-cycle-toggle" aria-label={paused ? "Play research ticker" : "Pause research ticker"} onClick={() => setPaused(value => !value)}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>}</div>
    <div className="research-domain-summary" id="research-domain-panel" role="tabpanel" aria-labelledby={`research-domain-tab-${active}`}>
      <Motion.div key={domain.name} initial={{ opacity: motionEnabled ? 0 : 1, y: motionEnabled ? 10 : 0 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }}><div className="research-domain-lead"><h3>{domain.name}</h3><p>{domain.description}</p></div><ul className="research-capabilities" aria-label={`${domain.name} capabilities`}>{domain.capabilities.map(([icon, label]) => { const Icon = capabilityIcons[icon]; return <li key={label}><Icon size={25} strokeWidth={1.3} aria-hidden="true" /><span>{label}</span></li>; })}</ul></Motion.div>
      <details key={`details-${domain.name}`} open={detailsOpen} onToggle={event => setDetailsOpen(event.currentTarget.open)}><summary>Research focus <span aria-hidden="true">+</span></summary><ul>{domain.areas.map(area => <li key={area}>{area}</li>)}</ul></details>
      {domain.note && <p className="research-domain-note">{domain.note}</p>}
    </div>
  </div>;
}
