import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "../../story-slides.css";

const slides = [
  {
    id: "discover",
    label: "DISCOVER",
    title: "Questions worth exploring.",
    text: "Scientific curiosity and academic rigour, supported by research that turns open questions into new knowledge.",
    image: "/images/approach/discover.webp",
    alt: "Silver orbital rings circling a dark sphere on a black field",
  },
  {
    id: "create",
    label: "CREATE",
    title: "Ideas made buildable.",
    text: "Engineering, design and prototyping that shape research into working technology.",
    image: "/images/approach/develop.webp",
    alt: "Stacked metallic planes forming a stepped structure on a black field",
  },
  {
    id: "deploy",
    label: "DEPLOY",
    title: "Impact in the real world.",
    text: "Validation, partnership and scale that carry solutions from the lab into everyday use.",
    image: "/images/approach/deploy.webp",
    alt: "Dark cubes dispersing outward from a central block on a black field",
  },
];

export default function StorySlides({ motionEnabled }) {
  const section = useRef(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [loadImages, setLoadImages] = useState(false);
  const [manual, setManual] = useState(false);
  const count = slides.length;

  const goTo = (index) => {
    setActive((index + count) % count);
    setManual(true);
  };

  useEffect(() => {
    // Native lazy-loading may fetch images several screens early on phones.
    // Start this below-fold gallery only when the visitor approaches it.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setLoadImages(true);
      observer.disconnect();
    }, { rootMargin: "400px" });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!motionEnabled || manual || !inView || document.hidden) return;
    const timer = setTimeout(
      () => setActive((value) => (value + 1) % count),
      6000,
    );
    return () => clearTimeout(timer);
  }, [motionEnabled, manual, inView, active, count]);

  return (
    <section
      ref={section}
      id="vision-mission"
      className="story-slides"
      aria-labelledby="story-title"
    >
      <div className="story-wrap">
        <div className="story-head">
          <h2 id="story-title">
            The thinking behind <span>what comes next.</span>
          </h2>
          <p className="mono">DISCOVER / CREATE / DEPLOY</p>
        </div>
        <div
          className="story-stage"
          role="group"
          aria-roledescription="carousel"
          aria-label="The NavQriti approach"
          tabIndex={0}
          onKeyDown={(event) => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
            event.preventDefault();
            goTo(
              event.key === "Home"
                ? 0
                : event.key === "End"
                  ? count - 1
                  : active + (event.key === "ArrowRight" ? 1 : -1),
            );
          }}
        >
          {slides.map((slide, index) => (
            <figure
              key={slide.id}
              className={`story-slide ${index === active ? "is-active" : ""}`}
              aria-hidden={index !== active}
            >
              <img
                src={loadImages ? slide.image : undefined}
                alt={slide.alt}
                width="1200"
                height="900"
                loading="lazy"
                decoding="async"
              />
              <span className="story-shade" aria-hidden="true" />
              <figcaption>
                <span className="story-label mono">
                  {`0${index + 1} — ${slide.label}`}
                </span>
                <h3>{slide.title}</h3>
                <p>{slide.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="story-controls">
          <div className="story-dots">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(index)}
                className={index === active ? "is-active" : ""}
                aria-label={`Show ${slide.label.toLowerCase()} — 0${index + 1}`}
                aria-current={index === active ? "true" : undefined}
              >
                <span className="mono">0{index + 1}</span>
                <i aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="story-arrows">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Previous slide"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Next slide"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
