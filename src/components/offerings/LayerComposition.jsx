import { useEffect, useRef, useState } from "react";
// Local adaptation of Layer Composition: isometric layers open on viewport entry,
// idle gently and highlight their matching service. Labels also work on focus/tap.
export default function LayerComposition({ items, active, onSelect, motionEnabled }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!motionEnabled) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= .25), { threshold: .25 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [motionEnabled]);
  return <div className="off-layer-composition" ref={ref} data-open={!motionEnabled || visible} data-animate={motionEnabled && visible}>
    <div className="off-layer-glow" aria-hidden="true" />
    {items.map((item, index) => <div className="off-layer-position" key={item.title} style={{ "--layer": index, "--offset": `${(index - (items.length - 1) / 2) * 47}px` }}><div className="off-layer-float"><button className="off-layer" aria-label={`Explore ${item.title}`} aria-pressed={active === index} onClick={() => onSelect(index)} onFocus={() => onSelect(index)}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span></button></div></div>)}
    <span className="off-layer-label">{items[active]?.title}</span>
  </div>;
}
