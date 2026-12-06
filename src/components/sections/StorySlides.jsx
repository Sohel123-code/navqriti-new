import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import useAutoCycle from "../../hooks/useAutoCycle";
import "../../story-slides.css";

const slides = [
  {
    id: "discover",
    label: "DISCOVER",
    title: "Questions worth exploring.",
    text: "We investigate open questions through scientific and academic research.",
    image: "/images/approach/discover",
    alt: "Silver orbital rings circling a dark sphere on a black field",
  },
  {
    id: "create",
    label: "CREATE",
    title: "Ideas made buildable.",
    text: "We turn research into working prototypes through design and engineering.",
    image: "/images/approach/develop",
    alt: "Stacked metallic planes forming a stepped structure on a black field",
  },
  {
    id: "deploy",
    label: "DEPLOY",
    title: "Impact in the real world.",
    text: "We test solutions with partners and bring them into everyday use.",
    image: "/images/approach/deploy",
    alt: "Dark cubes dispersing outward from a central block on a black field",
  },
];

export default function StorySlides({ motionEnabled }) {
  const section = useRef(null);
  const [loadImages, setLoadImages] = useState(false);
  const count = slides.length;
  const { active, setActive, paused, setPaused, toggle } = useAutoCycle(section, count, motionEnabled && loadImages, 2000, 0.35);

  const goTo = (index) => {
    setActive((index + count) % count);
    setPaused(true);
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

  return (
    <section
      ref={section}
      id="vision-mission"
      className="story-slides section-pad"
      aria-labelledby="story-title"
    >
      <Container className="story-wrap">
        <SectionHeading number="03">OUR APPROACH</SectionHeading>
        <div className="story-head">
          <h2 id="story-title">From research <span>to impact.</span></h2>
          <div className="story-arrows">
            {motionEnabled && <button
              type="button"
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              onClick={toggle}
            >{paused ? <Play size={16} /> : <Pause size={16} />}</button>}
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
          <div className="story-controls story-dots" role="group" aria-label="Approach stages">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(index)}
                className={index === active ? "is-active" : ""}
                aria-label={`Show ${slide.label.toLowerCase()} — 0${index + 1}`}
                aria-current={index === active ? "true" : undefined}
              >
                <span>{slide.label.toLowerCase()}</span>
              </button>
            ))}
          </div>
          {slides.map((slide, index) => (
            <figure
              key={slide.id}
              className={`story-slide ${index === active ? "is-active" : ""}`}
              aria-hidden={index !== active}
            >
              <figcaption>
                <span className="story-step" aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{slide.title}</h3>
                  <p>{slide.text}</p>
                </div>
              </figcaption>
              <div className="story-art">
                <img
                  src={loadImages ? slide.image + "-640.webp" : undefined}
                  srcSet={loadImages ? `${slide.image}-240.webp 240w, ${slide.image}-640.webp 640w, ${slide.image}.webp 1200w` : undefined}
                  sizes="(max-width: 767px) 30vw, (max-width: 1000px) 32vw, 320px"
                  alt={slide.alt}
                  width="640"
                  height="480"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
