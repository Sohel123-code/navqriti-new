import TextHoverEffects from "../components/ui/TextHoverEffects";
import { useState } from "react";
import { institutionalSolutions, institutionalCapabilities } from "../data/organisation";
import { OfferingHero, Reveal, SectionTitle, MotionCards, OfferingClose } from "../components/offerings/OfferingPrimitives";
import ExpandedCards from "../components/offerings/ExpandedCards";
import LayerComposition from "../components/offerings/LayerComposition";
import "../offerings.css";
import "../organisation.css";

export default function InstitutionalSolutions({ motionEnabled, toggleMotion }) {
  const [active, setActive] = useState(0);
  return <main id="main" className="off-page org-page" data-motion={motionEnabled}><OfferingHero label="INSTITUTIONAL SOLUTIONS" title={<><TextHoverEffects text="Build capability." /><br /><span><TextHoverEffects text="Across generations." /></span></>} description="Learning, research and innovation initiatives shaped around your institution, people and priorities." motionEnabled={motionEnabled} toggleMotion={toggleMotion} background="Plasma" /><section className="off-wrap off-section"><Reveal motionEnabled={motionEnabled}><SectionTitle number="01" eyebrow="WHO WE SUPPORT" title="A pathway for every institution." /></Reveal><Reveal motionEnabled={motionEnabled}><ExpandedCards items={institutionalSolutions} motionEnabled={motionEnabled} /></Reveal></section><section className="off-wrap off-section"><Reveal motionEnabled={motionEnabled}><SectionTitle number="02" eyebrow="BUILD THE ENVIRONMENT" title={<TextHoverEffects text="People. Practice. Infrastructure." />} /></Reveal><div className="off-capability-split"><LayerComposition items={institutionalCapabilities} active={Math.max(active, 0)} onSelect={setActive} motionEnabled={motionEnabled} /><div id="institution-capabilities"><MotionCards items={institutionalCapabilities} motionEnabled={motionEnabled} active={active} onSelect={setActive} /></div></div><p className="off-note">Programmes, labs and Centres of Excellence are scoped with each institution. Infrastructure, activities and delivery depend on agreed objectives and feasibility.</p></section><OfferingClose motionEnabled={motionEnabled} /></main>;
}

