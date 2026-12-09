import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { OfferingIcon } from "./OfferingPrimitives";

export default function MotionCards({ items, motionEnabled, active: controlledActive, onSelect }) {
  const [internalActive, setActive] = useState(0);
  const active = controlledActive ?? internalActive;
  const id = useId();
  const activeRef = useRef(active);
  const hoverTimer = useRef(0);
  useEffect(() => { activeRef.current = active; }, [active]);
  useEffect(() => () => clearTimeout(hoverTimer.current), []);
  const setOpen = index => { setActive(index); onSelect?.(index); };
  const select = index => {
    const next = active === index ? -1 : index;
    setOpen(next);
  };
  return <div className="off-motion-cards" data-motion={motionEnabled}>
    {items.map((item, index) => {
      const open = active === index;
      return <article id={item.id} key={item.title} className="off-motion-card" data-open={open}
        onPointerEnter={event => {
          if (event.pointerType !== "mouse") return;
          clearTimeout(hoverTimer.current);
          if (active !== index) setOpen(index);
        }}
        onPointerLeave={event => {
          if (event.pointerType !== "mouse") return;
          clearTimeout(hoverTimer.current);
          hoverTimer.current = setTimeout(() => {
            if (activeRef.current === index) setOpen(-1);
          }, 100);
        }}>
        <h3><button onClick={() => select(index)} aria-expanded={open} aria-controls={`${id}-${index}`}>
          <OfferingIcon name={item.icon} size={22} /><span>{item.title}</span><Plus size={18} />
        </button></h3>
        <div className="off-motion-panel" id={`${id}-${index}`} inert={!open} aria-hidden={!open}>
          <div><div className="off-motion-body">
            {item.status && <span className="off-status">{item.status}</span>}
            <p>{item.description}</p>
            {item.features && <ul className="off-feature-list">{item.features.map(feature => <li key={feature}>{feature}</li>)}</ul>}
            {item.href && <a className="off-text-link" href={item.href}>{item.linkLabel || "Explore"}<ArrowUpRight size={17} /></a>}
          </div></div>
        </div>
      </article>;
    })}
  </div>;
}
