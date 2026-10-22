import ScrollRevealText from "../components/ui/ScrollRevealText";
import { useState } from "react";
import { platforms, platformNote, accessNote } from "../data/offerings";
import { OfferingHero, OfferingIcon, Reveal, SectionTitle, MotionCards, OfferingClose } from "../components/offerings/OfferingPrimitives";
import "../offerings.css";

export default function Platforms({ motionEnabled, toggleMotion }) {
  const [active, setActive] = useState(0);
  const selected = platforms[Math.max(active, 0)];
  return <main id="main" className="off-page off-platforms" data-motion={motionEnabled}>
    <OfferingHero label="PLATFORMS" title={<>Space to learn.<br /><span>Room to experiment.</span></>} description="Digital environments designed for skills progression, AI-supported learning and DeepTech exploration." motionEnabled={motionEnabled} toggleMotion={toggleMotion} background="Pulse" />
    <section className="off-wrap off-section" aria-labelledby="platforms-title"><Reveal motionEnabled={motionEnabled}><SectionTitle number="01" eyebrow="CONNECTED ENVIRONMENTS" title={<span id="platforms-title">Choose your starting point.</span>} /></Reveal><div className="off-platform-explorer"><div className="off-platform-visual" aria-hidden="true"><span className="off-eyebrow">NAVQRITI / PLATFORM DIRECTION</span><div className="off-platform-orbits"><i /><i /><i /><OfferingIcon name={selected.icon} size={64} /></div><p><ScrollRevealText>{selected.title}</ScrollRevealText></p><div className="off-platform-stages">{selected.stages.map((stage, index) => <span key={stage}><small>0{index + 1}</small>{stage}</span>)}</div></div><MotionCards items={platforms} motionEnabled={motionEnabled} active={active} onSelect={setActive} /></div><p className="off-note">{platformNote}</p><p className="off-note">{accessNote}</p></section>
    <section className="off-wrap off-section off-platform-principles" aria-label="Platform approach">{[["01", "Learn by doing.", "Structured progression, guided activities and practical exploration."], ["02", "Keep understanding central.", "AI supports learning and experimentation; people verify and decide."], ["03", "Shape the implementation.", "Tools, features and access are defined for the approved institutional context."]].map(([number, title, description]) => <Reveal as="article" motionEnabled={motionEnabled} key={title}><span className="off-eyebrow">{number}</span><h2><ScrollRevealText>{title}</ScrollRevealText></h2><p><ScrollRevealText>{description}</ScrollRevealText></p></Reveal>)}</section>
    <OfferingClose motionEnabled={motionEnabled} />
  </main>;
}
