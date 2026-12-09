import { useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ScrollRevealText from "./ScrollRevealText";

import "./topic-carousel.css";

export default function TopicCarousel({ label, items, motionEnabled, cardClassName }) {
  const track = useRef(null);
  const id = useId();
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    const sync = () => {
      const start = el.scrollLeft <= 1;
      const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 1;
      setEdges(previous => previous.start === start && previous.end === end ? previous : { start, end });
    };
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    el.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", sync);
    };
  }, []);

  function move(direction) {
    const el = track.current;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    el.scrollTo({ left: (Math.round(el.scrollLeft / step) + direction) * step, behavior: motionEnabled ? "smooth" : "instant" });
  }

  return <div className="ai-topic-carousel" role="region" aria-roledescription="carousel" aria-label={label}>
    <div id={id} ref={track} className="ai-topic-track" tabIndex={0} role="group" aria-label={label + " cards"}
      onKeyDown={event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }}>
      {items.map(([title, description], index) => (
        <article key={title} className={cardClassName}>
          <span className="ai-mini">{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
          <h3><ScrollRevealText>{title}</ScrollRevealText></h3>
          <p><ScrollRevealText>{description}</ScrollRevealText></p>
        </article>
      ))}
    </div>
    <div className="ai-topic-controls">
      <button type="button" aria-label={`Previous ${label} card`} aria-controls={id} disabled={edges.start} onClick={() => move(-1)}><ArrowLeft size={18} /></button>
      <button type="button" aria-label={`Next ${label} card`} aria-controls={id} disabled={edges.end} onClick={() => move(1)}><ArrowRight size={18} /></button>
    </div>
  </div>;
}
