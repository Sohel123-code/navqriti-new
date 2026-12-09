import { Fragment, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import "./pathway-cards.css";

export default function PathwayCards({ items }) {
  const [selected, setSelected] = useState(items[0]?.id);
  return (
    <div className="off-pathways" role="group" aria-label="Institutional pathways" style={{ "--pathway-count": items.length }}>
      {items.map((item, index) => (
        <Fragment key={item.id}>
          <button type="button" className="off-pathway-choice" style={{ gridRow: index + 1 }}
            aria-pressed={selected === item.id} aria-controls={item.id}
            onPointerEnter={event => {
              if (event.pointerType === "mouse" && !event.currentTarget.parentElement.querySelector(".off-pathway:focus-within")) {
                setSelected(item.id);
              }
            }}
            onFocus={() => setSelected(item.id)} onClick={() => setSelected(item.id)}>
            {item.title}
          </button>
          <article id={item.id} className="off-pathway" data-selected={selected === item.id}
            aria-labelledby={item.id + "-title"}>
            <p className="off-eyebrow">{item.audience}</p>
            <h3 id={item.id + "-title"}>{item.title}</h3>
            <p>{item.description}</p>
            <ul>{item.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            <a className="off-text-link" href={item.href} aria-label={`Explore the pathway for ${item.title}`}>
              Explore the pathway <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </article>
        </Fragment>
      ))}
    </div>
  );
}
