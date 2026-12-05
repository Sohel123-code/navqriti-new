import { useId, useState } from "react";
import { AnimatePresence, MotionConfig, motion as Motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import ScrollRevealText from "../ui/ScrollRevealText";
import { OfferingIcon } from "./OfferingPrimitives";

// Motion Cards reference: a compact stack expands one card with a spring.
// Buttons, aria-expanded and unmounted closed panels make it usable on touch/keyboard.
export default function MotionCards({ items, motionEnabled, active: controlledActive, onSelect }) {
  const [internalActive, setActive] = useState(0);
  const active = controlledActive ?? internalActive;
  const id = useId();
  const select = index => { const next = active === index ? -1 : index; setActive(next); onSelect?.(next); };
  return <MotionConfig reducedMotion={motionEnabled ? "never" : "always"}><div className="off-motion-cards">{items.map((item, index) => <Motion.article id={item.id} layout={motionEnabled} key={item.title} className="off-motion-card" data-open={active === index} transition={{ type: "spring", stiffness: 330, damping: 34 }}><h3><button onClick={() => select(index)} aria-expanded={active === index} aria-controls={`${id}-${index}`}><OfferingIcon name={item.icon} size={22} /><span>{item.title}</span><Plus size={18} /></button></h3><AnimatePresence initial={false}>{active === index && <Motion.div id={`${id}-${index}`} initial={{ height: motionEnabled ? 0 : "auto", opacity: motionEnabled ? 0 : 1 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: motionEnabled ? .3 : 0 }}><div className="off-motion-body">{item.status && <span className="off-status">{item.status}</span>}<p><ScrollRevealText>{item.description}</ScrollRevealText></p>{item.features && <ul className="off-feature-list">{item.features.map(feature => <li key={feature}>{feature}</li>)}</ul>}{item.href && <a className="off-text-link" href={item.href}>{item.linkLabel || "Explore"}<ArrowUpRight size={17} /></a>}</div></Motion.div>}</AnimatePresence></Motion.article>)}</div></MotionConfig>;
}
