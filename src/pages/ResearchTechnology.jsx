import ScrollRevealText from "../components/ui/ScrollRevealText";
import PartnerLink from "../components/ui/PartnerLink";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import ScrollReveal from "../components/ui/ScrollReveal";
import { Pause, Play, Plus } from "lucide-react";
import SceneBoundary from "../components/ui/SceneBoundary";
import useSceneReady from "../hooks/useSceneReady";
import QuantumFieldFallback from "../components/ui/QuantumFieldFallback";
import FrontierIllustration from "../components/ui/FrontierIllustration";
import { researchPrinciples, researchCollaboration } from "../data/researchContent";
import ResearchDomainTicker from "../components/ui/ResearchDomainTicker";
import ResearchProcess from "../components/ui/ResearchProcess";
import "../quantum.css";
import "../research-interactions.css";

const QuantumLiquidHero = lazy(() => import("../components/hero/QuantumLiquidHero"));
const QuantumField = lazy(() => import("../three/scenes/QuantumField"));


function Reveal(props) { return <ScrollReveal variant="cinematic" {...props} />; }

export default function ResearchTechnology({ motionEnabled, toggleMotion }) {
  const [mode, setMode] = useState(0);
  const [phase, setPhase] = useState(90);
  const fieldRef = useRef(null);
  const heroRef = useRef(null);
  const heroReady = useSceneReady(heroRef, 700);
  const fieldReady = useSceneReady(fieldRef, 100);
  useEffect(() => {
    const title = document.title;
    const theme = document.querySelector('meta[name="theme-color"]');
    const description = document.querySelector('meta[name="description"]');
    const oldDescription = description?.content;
    const oldTheme = theme?.content;
    document.title = "NavQriti — Research & Technology";
    theme?.setAttribute("content", "#050505");
    description?.setAttribute("content", "Explore NavQriti research in Applied AI, Generative AI, Quantum Technologies and converging DeepTech. Translating research into real-world impact.");
    return () => { document.title = title; if (oldDescription) description.content = oldDescription; if (oldTheme) theme.content = oldTheme; };
  }, []);
  return <div className={`quantum-page ${motionEnabled ? "" : "quantum-still"}`}>
    <main id="research-main">
      <section ref={heroRef} className="quantum-hero" aria-labelledby="quantum-title">
        {heroReady && <SceneBoundary><Suspense fallback={null}><QuantumLiquidHero motionEnabled={motionEnabled} /></Suspense></SceneBoundary>}
        <div className="quantum-hero-shade" />
        <div className="quantum-hero-top quantum-wrap" data-reveal><span>NAVQRITI / RESEARCH & TECHNOLOGY</span><span>RESEARCH WITHOUT BARRIERS</span></div>
        <FrontierIllustration subject="orbital" className="research-hero-orbits" />
        <Reveal className="quantum-hero-copy quantum-wrap" motionEnabled={motionEnabled}>
          <p className="quantum-eyebrow">ADVANCING INTELLIGENCE. ENGINEERING INNOVATION.</p>
          <h1 id="quantum-title"><ScrollRevealText>Creating what<br />comes <em>next.</em></ScrollRevealText></h1>
          <div className="quantum-hero-bottom"><p><ScrollRevealText>AI, quantum and engineering.<br />Research that becomes real-world solutions.</ScrollRevealText></p></div>
        </Reveal>
        <div className="quantum-hero-foot quantum-wrap" data-reveal><span>RESEARCH / TECHNOLOGY / INNOVATION / IMPACT</span><button onClick={toggleMotion} aria-label={motionEnabled ? "Pause page animations" : "Play page animations"}>{motionEnabled ? <Pause size={13} /> : <Play size={13} />}{motionEnabled ? "PAUSE MOTION" : "PLAY MOTION"}</button></div>
      </section>

      <section className="quantum-lab quantum-wrap" id="quantum-lab" aria-labelledby="quantum-lab-title" ref={fieldRef}>
        <Reveal motionEnabled={motionEnabled} className="research-domains-heading"><p className="quantum-eyebrow">01 / OUR RESEARCH DOMAINS</p><h2 id="quantum-lab-title"><ScrollRevealText>Four connected research fields.</ScrollRevealText></h2><p>Select a field to see what we explore and build.</p></Reveal>
        <Reveal motionEnabled={motionEnabled}><ResearchDomainTicker motionEnabled={motionEnabled} /></Reveal>
        <div className="quantum-lab-stage" data-reveal>
          <div className="quantum-lab-label"><span><i /> LIVE EXPLORATION</span><span>{mode === 0 ? "01 / INTERFERENCE" : "02 / ORBITAL"}</span></div>
          <QuantumFieldFallback mode={mode} phase={phase} />
          {fieldReady && <SceneBoundary><Suspense fallback={null}><QuantumField motionEnabled={motionEnabled} mode={mode} phase={phase} /></Suspense></SceneBoundary>}
          <div className="quantum-field-caption"><span>{mode === 0 ? "Two waves. One evolving field." : "A cloud of possibility."}</span><small>Illustrative visualization, not a quantum simulation.</small></div>
        </div>
        <div className="quantum-lab-controls" data-reveal>
          <div className="quantum-modes" aria-label="Particle structure">{["Interference", "Orbital cloud"].map((label, index) => <button key={label} aria-pressed={mode === index} onClick={() => setMode(index)}>{label}<Plus size={14} /></button>)}</div>
          <label className="quantum-phase"><span>PHASE <output>{phase}°</output></span><input aria-label="Field phase" type="range" min="0" max="180" value={phase} onChange={event => setPhase(Number(event.target.value))} /></label>
        </div>

      </section>

      <section id="quantum-campus" className="quantum-campus quantum-wrap" aria-labelledby="quantum-campus-title">
        <Reveal motionEnabled={motionEnabled} className="quantum-campus-heading"><p className="quantum-eyebrow">02 / OUR PROCESS</p><h2 id="quantum-campus-title"><ScrollRevealText>Research to <span>impact.</span></ScrollRevealText></h2></Reveal>
        <div className="quantum-campus-grid">
          <Reveal motionEnabled={motionEnabled} className="quantum-access"><p className="quantum-eyebrow">OUR PHILOSOPHY</p><h3 className="quantum-access-title"><ScrollRevealText>Discover.<br />Create.<br />Deploy.</ScrollRevealText></h3><p><ScrollRevealText>Science. Academia. Enterprise. Connected.</ScrollRevealText></p><div className="quantum-compute" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ "--cell": i }} />)}</div></Reveal>
          <Reveal motionEnabled={motionEnabled}><ResearchProcess motionEnabled={motionEnabled} /></Reveal>
        </div>

      </section>

      <section className="quantum-path quantum-wrap" aria-labelledby="quantum-path-title">
        <Reveal motionEnabled={motionEnabled}><p className="quantum-eyebrow">03 / OUR APPROACH</p><div className="quantum-path-heading"><h2 id="quantum-path-title"><ScrollRevealText>How we <span>work.</span></ScrollRevealText></h2></div></Reveal>
        <div className="research-principles">{researchPrinciples.map(([title, description], index) => <Reveal key={title} motionEnabled={motionEnabled}><details name="research-principles"><summary><span className="quantum-eyebrow">0{index + 1}</span><h3><ScrollRevealText>{title}</ScrollRevealText></h3><Plus size={20} aria-hidden="true" /></summary><p><ScrollRevealText>{description}</ScrollRevealText></p></details></Reveal>)}</div>
      </section>
      <section className="quantum-path research-collaboration quantum-wrap" id="research-collaboration" aria-labelledby="research-collaboration-title">
        <Reveal motionEnabled={motionEnabled}><p className="quantum-eyebrow">04 / COLLABORATION</p><div className="quantum-path-heading"><h2 id="research-collaboration-title"><ScrollRevealText>Build <span>with us.</span></ScrollRevealText></h2></div><p className="research-intro"><ScrollRevealText>Universities. Researchers. Industry. Innovators.</ScrollRevealText></p></Reveal>
        <div className="quantum-steps">{researchCollaboration.map(([title, description], index) => <Reveal key={title} motionEnabled={motionEnabled} order={index}><span>{String(index + 1).padStart(2, "0")}</span><h3><ScrollRevealText>{title}</ScrollRevealText></h3><p><ScrollRevealText>{description}</ScrollRevealText></p></Reveal>)}</div>
        <div data-reveal><PartnerLink dark /></div>
      </section>
    </main>
  </div>;
}
