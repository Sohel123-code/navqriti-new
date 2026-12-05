import MotionCards from "../components/offerings/MotionCards";
import ScrollRevealText from "../components/ui/ScrollRevealText";
import { useState } from "react";
import { platforms, platformNote, accessNote } from "../data/offerings";
import { OfferingHero, OfferingIcon, Reveal, SectionTitle } from "../components/offerings/OfferingPrimitives";
import "../offerings.css";

const principles = [
  { number: "01", icon: "book", title: "Learn by doing.", description: "Structured progression, guided activities and practical exploration." },
  { number: "02", icon: "search", title: "Understand the why.", description: "AI supports learning and experimentation; people verify and decide." },
  { number: "03", icon: "workflow", title: "Apply in your context.", description: "Tools, features and access are defined for the approved institutional context." },
];

export default function Platforms({ motionEnabled, toggleMotion }) {
  const [active, setActive] = useState(0);
  const selected = platforms[Math.max(active, 0)];
  return <main id="main" className="off-page off-platforms" data-motion={motionEnabled}>
    <OfferingHero label="PLATFORMS" title={<>Space to learn.<br /><span>Room to experiment.</span></>} description="Digital environments designed for skills progression, AI-supported learning and DeepTech exploration." motionEnabled={motionEnabled} toggleMotion={toggleMotion} background="Pulse" />
    <section className="off-wrap off-section" aria-labelledby="platforms-title"><Reveal motionEnabled={motionEnabled}><SectionTitle number="01" eyebrow="CONNECTED ENVIRONMENTS" title={<span id="platforms-title">Choose your starting point.</span>} /></Reveal><div className="off-platform-explorer"><div className="off-platform-visual" aria-hidden="true"><span className="off-eyebrow">NAVQRITI / PLATFORM DIRECTION</span><div className="off-platform-orbits"><i /><i /><i /><OfferingIcon name={selected.icon} size={64} /></div><p><ScrollRevealText>{selected.title}</ScrollRevealText></p><div className="off-platform-stages">{selected.stages.map((stage, index) => <span key={stage}><small>0{index + 1}</small>{stage}</span>)}</div></div><MotionCards items={platforms} motionEnabled={motionEnabled} active={active} onSelect={setActive} /></div><p className="off-note">{platformNote}</p><p className="off-note">{accessNote}</p></section>
    <section className="off-wrap off-section off-platform-principles" aria-labelledby="platform-approach-title">
      <Reveal motionEnabled={motionEnabled} className="off-platform-principles-heading">
        <p className="off-eyebrow">02 / OUR PLATFORM APPROACH</p>
        <h2 id="platform-approach-title"><ScrollRevealText>Learn. Understand. Apply.</ScrollRevealText></h2>
      </Reveal>
      <div className="off-platform-principles-grid">
        {principles.map(({ number, icon, title, description }, index) => (
          <Reveal as="article" className="off-platform-principle" motionEnabled={motionEnabled} order={index} key={number}>
            <div className="off-platform-principle-top">
              <span className="off-platform-principle-icon"><OfferingIcon name={icon} size={23} /></span>
              <span className="off-eyebrow" aria-hidden="true">{number}</span>
            </div>
            <h3><ScrollRevealText>{title}</ScrollRevealText></h3>
            <p><ScrollRevealText>{description}</ScrollRevealText></p>
          </Reveal>
        ))}
      </div>
    </section>

  </main>;
}
