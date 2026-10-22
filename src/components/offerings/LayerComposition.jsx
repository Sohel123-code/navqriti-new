import { useRef } from "react";
import { useInView } from "framer-motion";
// Local adaptation of Layer Composition: isometric layers open on viewport entry,
// idle gently and highlight their matching service. Labels also work on focus/tap.
export default function LayerComposition({ items, active, onSelect, motionEnabled }) {
  const ref = useRef(null);
  const visible = useInView(ref, { amount: .25 });
  return <div className="off-layer-composition" ref={ref} data-open={!motionEnabled || visible} data-animate={motionEnabled && visible}>
    <div className="off-layer-glow" aria-hidden="true" />
    {items.map((item, index) => <div className="off-layer-position" key={item.title} style={{ "--layer": index, "--offset": `${(index - (items.length - 1) / 2) * 47}px` }}><div className="off-layer-float"><button className="off-layer" aria-label={`Explore ${item.title}`} aria-pressed={active === index} onClick={() => onSelect(index)} onFocus={() => onSelect(index)}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span></button></div></div>)}
    <a className="off-layer-label" href={`#${items[active]?.id}`}>{items[active]?.title} ↗</a>
  </div>;
}
