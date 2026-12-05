import ScrollRevealText from "../ui/ScrollRevealText";
import { useId, useState } from "react";
import { MotionConfig, motion as Motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { OfferingIcon } from "./OfferingPrimitives";
import "./expanded-cards.css";

// Local adaptation of the supplied Framer Expanded Card: one open flex panel,
// spring expansion, desktop hover selection and a stacked touch layout.
export default function ExpandedCards({ items, motionEnabled }) {
  const [active, setActive] = useState(0);
  const id = useId();
  return <MotionConfig reducedMotion={motionEnabled ? "never" : "always"}><div className="off-expanded-cards">
    {items.map((item, index) => {
      const open = active === index;
      return <Motion.article key={item.id} id={item.id} className="off-expanded-card" data-open={open}
        animate={{ flexGrow: open ? 4 : 1 }}
        transition={motionEnabled ? { type: "spring", stiffness: 160, damping: 30 } : { duration: 0 }}
        onPointerEnter={event => { if (event.pointerType === "mouse" && !event.currentTarget.parentElement.contains(document.activeElement)) setActive(index); }}>
        <div className="off-expanded-art" aria-hidden="true"><i /><i /><OfferingIcon name={item.icon} size={100} /></div>
        <h3><button id={`${id}-trigger-${index}`} aria-expanded={open} aria-controls={`${id}-panel-${index}`}
          onClick={() => setActive(index)} onFocus={() => setActive(index)}>
          <span className="off-expanded-number">{String(index + 1).padStart(2, "0")}</span>
          <span className="off-expanded-label">{item.title}</span><Plus size={20} />
        </button></h3>
        <div id={`${id}-panel-${index}`} role="region" aria-labelledby={`${id}-trigger-${index}`} hidden={!open} className="off-expanded-panel">
          {open && <Motion.div initial={{ opacity: motionEnabled ? 0 : 1 }} animate={{ opacity: 1 }} transition={{ duration: motionEnabled ? .3 : 0, delay: motionEnabled ? .15 : 0 }}>
            <p className="off-eyebrow">{item.audience}</p>
            <p className="off-expanded-description"><ScrollRevealText>{item.description}</ScrollRevealText></p>
            <ul>{item.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            <a className="off-text-link" href={item.href}>Explore the pathway <ArrowUpRight size={17} /></a>
          </Motion.div>}
        </div>
      </Motion.article>;
    })}
  </div></MotionConfig>;
}
