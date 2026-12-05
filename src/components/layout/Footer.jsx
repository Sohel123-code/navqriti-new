import { ArrowUp, ArrowUpRight } from "lucide-react";
import { lazy, Suspense, useRef } from 'react';
import useSceneReady from '../../hooks/useSceneReady';
const ParticleText = lazy(() => import('../ui/ParticleText'));
import Container from "../ui/Container";
import { contactEmail } from "../../data/contact";

const groups = [
  { title: "Explore", links: [["About Us", "/about"], ["Research & Technology", "/research-technology"], ["Artificial Intelligence", "/artificial-intelligence"]] },
  { title: "Offerings", links: [["Products", "/products"], ["Services", "/services"], ["Platforms", "/platforms"], ["Institutional Solutions", "/solutions"]] },
  { title: "Connect", links: [["Partnerships", "/partnerships"], ["Contact", "/contact"]] },
  { title: "Legal", links: [["Privacy Policy", "/privacy-policy"], ["Terms of Use", "/terms"], ["Cookie Preferences", "/cookie-preferences"]] },
];

export default function Footer({ motionEnabled, dark = false }) {
  const signature = useRef(null);
  const ready = useSceneReady(signature);
  return (
    <footer className={`site-footer${dark ? " site-footer--dark" : ""}`}>
      <Container>
        <div className="site-footer-grid">
          <div className="site-footer-intro" data-reveal>
            <a className="site-footer-brand" href="/" aria-label="NavQriti home">NavQriti<span aria-hidden="true">↗</span></a>
            <p>Connecting education, research and industry through AI and quantum technologies.</p>
            <span className="site-footer-tagline">Creating what comes next.</span>
          </div>
          {groups.map(group => <nav key={group.title} aria-label={`Footer ${group.title}`} data-reveal>
            <h2>{group.title}</h2>
            <ul>{group.links.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>
            {group.title === "Connect" && <a className="site-footer-email" href={`mailto:${contactEmail}`}>{contactEmail}<ArrowUpRight size={13} aria-hidden="true" /></a>}
          </nav>)}
        </div>
        <div className="site-footer-signature" ref={signature}>
          {ready ? <Suspense fallback={<span className="footer-signature-label">NavQriti</span>}><ParticleText motionEnabled={motionEnabled} color={dark ? "#f7f7f5" : "#191919"} /></Suspense> : <span className="footer-signature-label">NavQriti</span>}
        </div>
        <div className="site-footer-bottom" data-reveal>
          <div><p>© {new Date().getFullYear()} NavQriti. All rights reserved.</p><p>A unit of Nyeras Edu-Tech and Innovations Private Limited.</p></div>
          <button className="site-footer-top" type="button" aria-label="Back to top" onClick={() => {
            window.scrollTo({ top: 0, behavior: motionEnabled ? "smooth" : "instant" });
          }}><ArrowUp size={20} aria-hidden="true" /></button>
        </div>
      </Container>
    </footer>
  );
}
