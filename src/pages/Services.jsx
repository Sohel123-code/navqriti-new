import MotionCards from "../components/offerings/MotionCards";
import { useState } from "react";
import { services, capabilityAreas } from "../data/offerings";
import { OfferingHero, Reveal, SectionTitle, OfferingIcon } from "../components/offerings/OfferingPrimitives";
import LayerComposition from "../components/offerings/LayerComposition";
import "../offerings.css";

export default function Services({ motionEnabled, toggleMotion }) {
  const [active, setActive] = useState(0);
  return <main id="main" className="off-page off-services" data-motion={motionEnabled}>
    <OfferingHero label="SERVICES" title={<>Your challenge.<br /><span>Shared expertise.</span></>} description="Research, technology and innovation support for institutions, researchers, startups and industry." motionEnabled={motionEnabled} toggleMotion={toggleMotion} background="none"><LayerComposition items={services} active={active} onSelect={setActive} motionEnabled={motionEnabled} /></OfferingHero>
    <section className="off-wrap off-section" aria-labelledby="services-title"><Reveal motionEnabled={motionEnabled}><SectionTitle number="01" eyebrow="HOW WE CAN HELP" title={<span id="services-title">Expertise, put to work.</span>}>Each engagement starts with agreed objectives, available capabilities and clear deliverables.</SectionTitle></Reveal><div className="off-program-grid off-service-grid">{services.map(item => <article key={item.id} id={item.id} className="off-service-card">
      <h3 className="off-service-title"><OfferingIcon name={item.icon} size={22} /><span>{item.title}</span></h3>
      <p className="off-service-description">{item.description}</p>
      <ul className="off-feature-list">{item.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
    </article>)}</div></section>
    <section className="off-wrap off-section off-capability-split" aria-labelledby="service-capabilities-title"><Reveal motionEnabled={motionEnabled}><SectionTitle number="02" eyebrow="AI CAPABILITY AREAS" title={<span id="service-capabilities-title">From intelligence<br />to application.</span>}>Five connected capabilities. Select one to explore.</SectionTitle><a className="off-text-link" href="/artificial-intelligence">Explore Artificial Intelligence ↗</a></Reveal><Reveal motionEnabled={motionEnabled}><MotionCards items={capabilityAreas} motionEnabled={motionEnabled} /></Reveal></section>

  </main>;
}
