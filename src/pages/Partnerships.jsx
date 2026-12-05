import { ArrowUpRight, ShieldCheck } from "lucide-react";
import ScrollRevealText from "../components/ui/ScrollRevealText";
import TextHoverEffects from "../components/ui/TextHoverEffects";
import { partnershipTypes } from "../data/organisation";
import { OfferingHero, Reveal, SectionTitle, ProgramCard, OfferingIcon } from "../components/offerings/OfferingPrimitives";
import "../offerings.css";
import "../organisation.css";

const proposalSteps = [
  { title: "Introduce the opportunity", description: "Share your organisation, challenge and intended outcome." },
  { title: "Define the collaboration", description: "Discuss expertise, scope and a practical way to work together." },
  { title: "Agree the next step", description: "Document responsibilities and any confidentiality or intellectual-property arrangements." },
];

export default function Partnerships({ motionEnabled, toggleMotion }) {
  return (
    <main id="main" className="off-page org-page" data-motion={motionEnabled}>
      <OfferingHero
        label="PARTNERSHIPS"
        title={<><TextHoverEffects text="Different expertise." /><br /><span><TextHoverEffects text="Shared possibility." /></span></>}
        description="Collaborate across research, technology, industry and education to turn meaningful ideas into practical outcomes."
        motionEnabled={motionEnabled}
        toggleMotion={toggleMotion}
        background="Plasma"
        backgroundPalette="reference"
      >
        <div className="org-partner-art" aria-hidden="true"><i /><i /><OfferingIcon name="network" size={75} /></div>
      </OfferingHero>

      <section className="off-wrap off-section">
        <Reveal motionEnabled={motionEnabled}><SectionTitle number="01" eyebrow="WAYS TO COLLABORATE" title={<TextHoverEffects text="Start with a shared question." />} /></Reveal>
        <div className="off-program-grid org-two-columns">
          {partnershipTypes.map((item, index) => <ProgramCard key={item.id} item={item} index={index} motionEnabled={motionEnabled} />)}
        </div>
      </section>

      <section className="off-wrap off-section org-proposal" id="collaboration-proposal" aria-labelledby="proposal-title">
        <p className="off-eyebrow org-proposal-label">02 / COLLABORATION PROPOSALS</p>
        <div className="org-proposal-layout">
          <Reveal className="org-proposal-intro" motionEnabled={motionEnabled}>
            <h2 id="proposal-title"><ScrollRevealText>From a shared idea<br />to a clear next step.</ScrollRevealText></h2>
            <a className="partner-link org-proposal-action" href="/contact?enquiry=Institutional%20partnership#contact-enquiries">
              <span>Prepare a collaboration enquiry</span><ArrowUpRight size={20} aria-hidden="true" />
            </a>
            <aside className="org-proposal-note">
              <ShieldCheck size={20} aria-hidden="true" />
              <div>
                <strong>Start with a non-confidential outline.</strong>
                <p>Detailed research, unpublished inventions and sensitive information need an authorised channel.</p>
              </div>
            </aside>
          </Reveal>
          <ol className="org-proposal-timeline" aria-label="Collaboration process">
            {proposalSteps.map(({ title, description }, index) => (
              <Reveal as="li" className="org-proposal-step" motionEnabled={motionEnabled} order={index} key={title}>
                <span className="org-proposal-number" aria-hidden="true">0{index + 1}</span>
                <div className="org-proposal-step-copy">
                  <h3><ScrollRevealText>{title}</ScrollRevealText></h3>
                  <p><ScrollRevealText>{description}</ScrollRevealText></p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
