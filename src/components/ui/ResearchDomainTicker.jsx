import { useRef, useState } from "react";
import { Pause, Play, TrendingUp, Lightbulb, Workflow, FileText, Search, Bot, Atom, Network, FlaskConical, Cpu, Boxes } from "lucide-react";
import { researchDomains } from "../../data/researchContent";
import useVisibleCycle from "../../hooks/useVisibleCycle";

const capabilityIcons = { predict: TrendingUp, decide: Lightbulb, automate: Workflow, create: FileText, search: Search, agent: Bot, quantum: Atom, hybrid: Network, test: FlaskConical, engineer: Cpu, prototype: Boxes };

// Keep all four choices in view. Only the detail panel changes; no clipped
// marquee, duplicated labels or invisible text during a transition.
export default function ResearchDomainTicker({ motionEnabled }) {
  const ref = useRef(null);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const running = motionEnabled && !paused && !focused && !detailsOpen;
  const [active, setActive] = useVisibleCycle(ref, running, researchDomains.length, 6000);
  const domain = researchDomains[active];
  const select = index => { setActive(index); setDetailsOpen(false); };
  const onKeyDown = (event, index) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const count = researchDomains.length;
    const next = event.key === "Home" ? 0 : event.key === "End" ? count - 1 : (index + (event.key === "ArrowRight" ? 1 : count - 1)) % count;
    select(next); ref.current.querySelector(`#research-domain-tab-${next}`)?.focus();
  };
  return <div className="research-domain-explorer" ref={ref} data-running={running}
    onPointerDownCapture={() => setFocused(false)} onKeyDownCapture={() => setFocused(true)} onFocusCapture={event => setFocused(event.target.matches(":focus-visible"))} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div className="research-domain-toolbar"><span>Explore our expertise</span>{motionEnabled && <button className="research-cycle-toggle" aria-label={paused ? "Play research domains" : "Pause research domains"} onClick={() => setPaused(value => !value)}>{paused ? <Play size={15} /> : <Pause size={15} />}<span>{paused ? "Play" : "Pause"}</span></button>}</div>
    <div className="research-domain-tabs" role="tablist" aria-label="Research domains">{researchDomains.map((item, index) => <button role="tab" key={item.name} id={`research-domain-tab-${index}`} aria-selected={active === index} aria-controls="research-domain-panel" tabIndex={active === index ? 0 : -1} onClick={() => select(index)} onKeyDown={event => onKeyDown(event, index)}><img src={item.image} alt="" width="64" height="64" loading="lazy" /><span className="research-domain-tab-copy"><small>0{index + 1}</small><strong>{item.name}</strong></span></button>)}</div>
    <div className="research-domain-summary" id="research-domain-panel" role="tabpanel" tabIndex={0} aria-labelledby={`research-domain-tab-${active}`}>
      <div className="research-domain-content" key={domain.name}>
        <div className="research-domain-lead"><span className="research-domain-index" aria-hidden="true">0{active + 1}</span><div><h3>{domain.title}</h3><p>{domain.description}</p></div></div>
        <ul className="research-capabilities" aria-label={`${domain.name} capabilities`}>{domain.capabilities.map(([icon, label]) => { const Icon = capabilityIcons[icon]; return <li key={label}><Icon size={22} strokeWidth={1.3} aria-hidden="true" /><span>{label}</span></li>; })}</ul>
        <details key={`details-${domain.name}`} open={detailsOpen} onToggle={event => setDetailsOpen(event.currentTarget.open)}><summary>Research focus <span aria-hidden="true">+</span></summary><ul>{domain.areas.map(area => <li key={area}>{area}</li>)}</ul></details>
        {domain.note && <p className="research-domain-note">{domain.note}</p>}
      </div>
    </div>
  </div>;
}
