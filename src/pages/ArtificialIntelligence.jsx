import ScrollRevealText from "../components/ui/ScrollRevealText";
import PartnerLink from "../components/ui/PartnerLink";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Cpu, GraduationCap, Pause, Play, Sparkles } from "lucide-react";
import ScrollReveal from "../components/ui/ScrollReveal";
import AIParticleHero from "../components/hero/AIParticleHero";
import AICapabilityRibbon from "../components/ui/AICapabilityRibbon";
import SceneBoundary from "../components/ui/SceneBoundary";
import { aiAudiences, aiPathway, ecosystemSupport } from "../data/aiPageContent";
import "../ai.css";

import useSceneReady from '../hooks/useSceneReady';
const LiquidImage = lazy(() => import("../components/ui/LiquidImage"));
const closingAlt = "Two figures supporting each other across a particle landscape";
function Reveal(props) {
  return <ScrollReveal {...props} variant="cinematic" />;
}
function ClosingImage() {
  return <img className="ai-liquid-fallback" src="/images/ai/closing.png" alt={closingAlt} loading="lazy" />;
}

function ApproachImage({ file }) {
  const frame = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: "240px 0px" });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);
  const image = <img src={`/images/ai/${file}`} alt="" width="512" height="512" loading="lazy" decoding="async" />;
  return <div ref={frame} className="ai-approach-art">{near && image}<noscript>{image}</noscript></div>;
}

function Heading({ number, label, title, children }) {
  return <div className="ai-heading"><p className="ai-kicker">//{number} — {label}</p><h2><ScrollRevealText>{title}</ScrollRevealText></h2>{children && <p className="ai-description"><ScrollRevealText>{children}</ScrollRevealText></p>}</div>;
}
function Actions() {
  return <div className="ai-actions"><a className="ai-pill" href="#ai-product">Explore AI capabilities</a></div>;
}
function WorkflowGraphic({ stage }) {
  return <div className="ai-workflow-art" style={{ backgroundImage: `url(/images/ai/workflow-${stage === 1 ? "two" : "one"}.png)` }} aria-label="Illustrative learning workflow">
    <div className="ai-terminal">
      <span className="ai-mini">{["DISCOVER / UNDERSTAND", "EXPERIMENT / BUILD", "VALIDATE / APPLY"][stage]}</span>
      {stage === 0 ? <><p><ScrollRevealText>▸ Explore the possibilities…</ScrollRevealText></p>{["AI systems", "Model capabilities", "Relevant use cases"].map(s => <div className="ai-terminal-row" key={s}><Check size={13} /><span>{s}</span><small>EXPLORE</small></div>)}<p className="ai-terminal-note">Understand capabilities, limitations and responsible use.</p></> : stage === 1 ? <><div className="ai-signal" aria-hidden="true"><svg viewBox="0 0 260 80"><path className="ai-grid-line" d="M0 20H260M0 40H260M0 60H260"/><path className="ai-signal-line" d="M0 61L18 56 35 59 53 50 66 55 79 19 92 50 114 46 131 40 145 44 163 34 175 12 190 42 211 37 230 30 248 34 260 27"/></svg></div><strong>Test. Design. Prototype.</strong><p><ScrollRevealText>Compare approaches, test workflows and document what you learn.</ScrollRevealText></p></> : <><span className="ai-status-label">THOUGHTFUL APPLICATION</span><p><ScrollRevealText>→ Verify outputs</ScrollRevealText></p><p><ScrollRevealText>→ Review reliability</ScrollRevealText></p><p><ScrollRevealText>→ Refine the solution</ScrollRevealText></p><div className="ai-terminal-row"><Check size={14} /> Keep human oversight</div></>}
    </div>
  </div>;
}

export default function ArtificialIntelligence({ motionEnabled, toggleMotion }) {
  const closingRef = useRef(null);
  const closingReady = useSceneReady(closingRef);
  useEffect(() => {
    document.title = "NavQriti AI — Build with AI. Own the Understanding.";
    const theme = document.querySelector('meta[name="theme-color"]');
    const description = document.querySelector('meta[name="description"]');
    const previous = description?.content;
    theme?.setAttribute("content", "#000000");
    description?.setAttribute("content", "Explore NavQriti’s AI ecosystem access, institutional support and practical pathways for learning, research and responsible application. Build with AI. Own the understanding.");
    return () => { theme?.setAttribute("content", "#050505"); if (previous) description?.setAttribute("content", previous); };
  }, []);
  return <div className={`ai-page ${motionEnabled ? "" : "ai-still"}`}>
    <main id="ai-main">
      <section className="ai-hero" id="ai-top">
        <AIParticleHero motionEnabled={motionEnabled} />
        <div className="ai-wrap ai-hero-content">
          <Reveal motionEnabled={motionEnabled}><p className="ai-kicker">// NAVQRITI / ARTIFICIAL INTELLIGENCE</p><h1><ScrollRevealText>BUILD<br />WITH AI.</ScrollRevealText></h1></Reveal>
          <Reveal className="ai-hero-side" motionEnabled={motionEnabled}><p><ScrollRevealText>Own the understanding.<br />AI ecosystem access and institutional support for purposeful learning, research and real-world applications.</ScrollRevealText></p><Actions /></Reveal>
        </div>
        <button className="ai-motion-control" onClick={toggleMotion} aria-label={motionEnabled ? "Pause page animations" : "Play page animations"}>{motionEnabled ? <Pause size={13} /> : <Play size={13} />}<span>{motionEnabled ? "PAUSE MOTION" : "PLAY MOTION"}</span></button>
      </section>

      <section className="ai-section ai-wrap" id="ai-challenge">
        <Reveal motionEnabled={motionEnabled}><Heading number="02" label="OUR APPROACH" title={<>EXPLORE WITH PURPOSE.<br />BUILD UNDERSTANDING.</>}>Practical experimentation meets critical understanding. Connect AI methods, models and workflows with research questions, institutional priorities and real-world problems.</Heading></Reveal>
        <div className="ai-challenges">{[
          ["barrier-access.jpg", "Explore AI systems", "Explore AI for learning, research and problem-solving.", Cpu],
          ["barrier-guidance.jpg", "Build practical skills", "Learn through guided experiments and hands-on projects.", Sparkles],
          ["barrier-understanding.jpg", "Apply responsibly", "Verify outputs, understand limitations and protect privacy.", GraduationCap],
        ].map(([img, text, detail, Icon], i) => <Reveal key={text} order={i} motionEnabled={motionEnabled}><ApproachImage file={img} /><h3><span className="ai-approach-icon" aria-hidden="true"><Icon size={19} /></span><ScrollRevealText>{text}</ScrollRevealText></h3><p className="ai-description ai-approach-copy"><ScrollRevealText>{detail}</ScrollRevealText></p></Reveal>)}</div>

      </section>

      <section className="ai-section ai-wrap" id="ai-ecosystem" aria-labelledby="ai-ecosystem-title">
        <Reveal motionEnabled={motionEnabled} className="ai-heading">
          <p className="ai-kicker">//03 — ACCESS & SUPPORT</p>
          <h2 id="ai-ecosystem-title"><ScrollRevealText>AI Ecosystem Access &amp; Institutional Support</ScrollRevealText></h2>
          <p className="ai-description"><ScrollRevealText>Practical support for learning, research, experimentation and development across a broad AI ecosystem.</ScrollRevealText></p>
        </Reveal>
        <div className="ai-support-grid">
          {ecosystemSupport.map(([title, text], i) => <Reveal as="article" className="ai-info-card" order={i % 3} motionEnabled={motionEnabled} key={title}>
            <span className="ai-mini">0{i + 1} / SUPPORT</span><h3><ScrollRevealText>{title}</ScrollRevealText></h3><p><ScrollRevealText>{text}</ScrollRevealText></p>
          </Reveal>)}
        </div>
        <Reveal motionEnabled={motionEnabled}><p className="ai-access-note">Access is available through eligible, approved or partner-supported arrangements. Provider terms, institutional permissions, licensing, eligibility and project requirements apply.</p></Reveal>
        <Reveal motionEnabled={motionEnabled} className="ai-solution-art ai-ecosystem-visual"><div>{["Explore relevant systems", "Experiment with purpose", "Build understanding", "Apply responsibly"].map(t => <span key={t}><i />{t}</span>)}</div></Reveal>
      </section>

      <section className="ai-section ai-capability-section" id="ai-product">
        <Reveal motionEnabled={motionEnabled} className="ai-wrap"><Heading number="04" label="AREAS OF AI CAPABILITY" title={<>EXPLORE SYSTEMS.<br />CREATE APPLICATIONS.</>}>From foundation models to research and product development. Explore five practical pathways.</Heading></Reveal>
        <Reveal motionEnabled={motionEnabled} className="ai-capability-frame"><AICapabilityRibbon motionEnabled={motionEnabled} /></Reveal>
      </section>

      <section className="ai-section ai-wrap" id="ai-audiences">
        <Reveal motionEnabled={motionEnabled}><Heading number="05" label="WHO THIS IS FOR" title={<>A PATHWAY FOR<br />YOUR AMBITION.</>}>Learning, research or organisational change. Start with your objectives.</Heading></Reveal>
        <div className="ai-audience-grid">{aiAudiences.map(([title, text], i) => <Reveal as="article" className="ai-info-card" order={i % 3} motionEnabled={motionEnabled} key={title}>
          <span className="ai-mini">0{i + 1}</span><h3><ScrollRevealText>{title}</ScrollRevealText></h3><p><ScrollRevealText>{text}</ScrollRevealText></p>
        </Reveal>)}</div>
      </section>

      <section className="ai-section ai-wrap" id="ai-workflow">
        <Reveal motionEnabled={motionEnabled}><Heading number="06" label="FROM EXPLORATION TO APPLICATION" title={<>TURN AWARENESS<br />INTO PRACTICE.</>}>A connected pathway, tailored to your experience, institutional context and intended outcomes.</Heading></Reveal>
        <ol className="ai-pathway" aria-label="From exploration to application">
          {aiPathway.map(([title, text], i) => <li key={title}>
            <Reveal motionEnabled={motionEnabled} className="ai-pathway-node" order={i % 3}>
              <span className="ai-pathway-number">0{i + 1}</span><h3><ScrollRevealText>{title}</ScrollRevealText></h3><p><ScrollRevealText>{text}</ScrollRevealText></p>
            </Reveal>
            {i < aiPathway.length - 1 && <ArrowRight className="ai-pathway-arrow" size={18} aria-hidden="true" />}
          </li>)}
        </ol>
        <div className="ai-workflow">{[
          ["01—DISCOVER / UNDERSTAND", "START WITH PURPOSE.", "Explore relevant AI systems and understand their capabilities, limitations and fit for your objectives."],
          ["02—EXPERIMENT / BUILD", "TEST YOUR IDEAS.", "Compare approaches, design workflows and build prototypes. Document findings and develop practical skills."],
          ["03—VALIDATE / APPLY", "MAKE IT MEANINGFUL.", "Verify outputs, test reliability and improve the solution before applying it to real-world needs."]
        ].map(([label, title, text], i) => <Reveal as="article" motionEnabled={motionEnabled} className="ai-workflow-card" style={{ "--step": i }} key={label}><div><p className="ai-kicker">{label}</p><h2><ScrollRevealText>{title}</ScrollRevealText></h2><p className="ai-description"><ScrollRevealText>{text}</ScrollRevealText></p></div><WorkflowGraphic stage={i} /></Reveal>)}</div>

      </section>

      <section className="ai-closing ai-closing-compact">
        <div ref={closingRef} className="ai-closing-image" data-reveal>
          <SceneBoundary fallback={<ClosingImage />}>
            <Suspense fallback={<ClosingImage />}>
              {closingReady ? <LiquidImage src="/images/ai/closing.png" alt={closingAlt} motionEnabled={motionEnabled} contain reveal={false} /> : <ClosingImage />}
            </Suspense>
          </SceneBoundary>
        </div>
        <Reveal motionEnabled={motionEnabled}><p className="ai-kicker">//07 — PARTNER WITH NAVQRITI</p><h2><ScrollRevealText>BUILD WITH AI.<br />OWN THE UNDERSTANDING.</ScrollRevealText></h2><p className="ai-description ai-audience-copy"><ScrollRevealText>Shape a practical pathway for learning, research, prototypes or responsible institutional AI adoption around your objectives.</ScrollRevealText></p><PartnerLink dark /></Reveal>
      </section>
    </main>
  </div>;
}
