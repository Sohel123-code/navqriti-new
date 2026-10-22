import ScrollRevealText from "../ui/ScrollRevealText";
import { lazy, Suspense, useId, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ArrowUpRight, Atom, BookOpen, Bot, Boxes, Compass, Cpu, FlaskConical, Network, Plus, Route, School, Search, Sparkles, Workflow, Pause, Play } from "lucide-react";
import ScrollReveal from "../ui/ScrollReveal";
import PartnerLink from "../ui/PartnerLink";

const LiquidBackground = lazy(() => import("../hero/LiquidBackground"));

const icons = { atom: Atom, book: BookOpen, bot: Bot, boxes: Boxes, compass: Compass, cpu: Cpu, flask: FlaskConical, network: Network, route: Route, school: School, search: Search, sparkles: Sparkles, workflow: Workflow };
export function OfferingIcon({ name, ...props }) { const Icon = icons[name] || Boxes; return <Icon aria-hidden="true" strokeWidth={1.25} {...props} />; }
export function Reveal({ motionEnabled, ...props }) { return <ScrollReveal motionEnabled={motionEnabled} {...props} />; }
export function SectionTitle({ number, eyebrow, title, children }) { return <div className="off-section-title"><p className="off-eyebrow">{number} / {eyebrow}</p><h2><ScrollRevealText>{title}</ScrollRevealText></h2>{children && <p><ScrollRevealText>{children}</ScrollRevealText></p>}</div>; }
// Adapted from the supplied Gradient Bars: staggered, floating gradient strips.
export function GradientBars({ motionEnabled, horizontal = false }) { return <div className={`off-gradient-bars ${horizontal ? "off-gradient-bars--horizontal" : ""}`} data-animate={motionEnabled} aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ "--bar": i, "--bar-height": `${42 + Math.sin(i * .55) * 28 + i * 1.1}%` }} />)}</div>; }
export function OfferingHero({ label, title, description, motionEnabled, toggleMotion, background = "Prism", backgroundPalette = "brand", children }) { return <section className={`off-hero ${children ? "off-hero--split" : ""}`}>{background !== "none" && <div className="off-liquid-background" data-preset={background} data-palette={backgroundPalette} aria-hidden="true"><Suspense fallback={null}><LiquidBackground preset={background} palette={backgroundPalette} motionEnabled={motionEnabled} /></Suspense></div>}<div className="off-wrap off-hero-content"><div className="off-hero-copy"><p className="off-eyebrow">NAVQRITI / {label}</p><h1><ScrollRevealText>{title}</ScrollRevealText></h1><p className="off-lead"><ScrollRevealText>{description}</ScrollRevealText></p><div className="off-hero-meta"><span>DISCOVER. CREATE. DEPLOY.</span><button onClick={toggleMotion} aria-label={motionEnabled ? "Pause page animations" : "Play page animations"}>{motionEnabled ? <Pause size={14} /> : <Play size={14} />}{motionEnabled ? "Pause motion" : "Play motion"}</button></div></div>{children}</div></section>; }

// Programs reference: gradient cards, icon tiles, numbered labels, lift and shimmer.
export function ProgramCard({ item, index, motionEnabled }) { return <Reveal motionEnabled={motionEnabled} as="article" className="off-program-reveal" order={index % 3}><div className="off-program-card" id={item.id}><span className="off-card-shimmer" aria-hidden="true" /><div className="off-card-top"><OfferingIcon name={item.icon} size={29} /><span className="off-eyebrow">{String(index + 1).padStart(2, "0")}</span></div>{item.audience && <p className="off-eyebrow">{item.audience}</p>}<h3><ScrollRevealText>{item.title}</ScrollRevealText></h3><p><ScrollRevealText>{item.description}</ScrollRevealText></p><ul className="off-feature-list">{item.features.map(feature => <li key={feature}>{feature}</li>)}</ul>{item.detail && <details className="off-details"><summary>What this includes <Plus size={16} /></summary><p><ScrollRevealText>{item.detail}</ScrollRevealText></p></details>}{item.href && <a className="off-text-link" href={item.href}>Explore {item.id === "ai-access" ? "AI" : "the pathway"}<ArrowUpRight size={17} /></a>}</div></Reveal>; }

// Motion Cards reference: a compact stack expands one card with a spring.
// Buttons, aria-expanded and unmounted closed panels make it usable on touch/keyboard.
export function MotionCards({ items, motionEnabled, active: controlledActive, onSelect }) {
  const [internalActive, setActive] = useState(0);
  const active = controlledActive ?? internalActive;
  const id = useId();
  const select = index => { const next = active === index ? -1 : index; setActive(next); onSelect?.(next); };
  return <div className="off-motion-cards">{items.map((item, index) => <Motion.article id={item.id} layout={motionEnabled} key={item.title} className="off-motion-card" data-open={active === index} transition={{ type: "spring", stiffness: 330, damping: 34 }}><h3><button onClick={() => select(index)} aria-expanded={active === index} aria-controls={`${id}-${index}`}><OfferingIcon name={item.icon} size={22} /><span>{item.title}</span><Plus size={18} /></button></h3><AnimatePresence initial={false}>{active === index && <Motion.div id={`${id}-${index}`} initial={{ height: motionEnabled ? 0 : "auto", opacity: motionEnabled ? 0 : 1 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: motionEnabled ? .3 : 0 }}><div className="off-motion-body">{item.status && <span className="off-status">{item.status}</span>}<p><ScrollRevealText>{item.description}</ScrollRevealText></p>{item.features && <ul className="off-feature-list">{item.features.map(feature => <li key={feature}>{feature}</li>)}</ul>}{item.href && <a className="off-text-link" href={item.href}>{item.linkLabel || "Explore"}<ArrowUpRight size={17} /></a>}</div></Motion.div>}</AnimatePresence></Motion.article>)}</div>;
}

export function OfferingClose({ motionEnabled }) { return <section className="off-close off-wrap"><Reveal motionEnabled={motionEnabled}><p className="off-eyebrow">BUILD WITH AI. OWN THE UNDERSTANDING.</p><h2><ScrollRevealText>Bring your next<br /><span>idea into focus.</span></ScrollRevealText></h2><p><ScrollRevealText>A research challenge, technology requirement or institutional initiative. Let’s explore it together.</ScrollRevealText></p><PartnerLink dark /></Reveal></section>; }

