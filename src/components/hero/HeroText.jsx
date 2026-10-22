import ScrollRevealText from "../ui/ScrollRevealText";
import { ArrowDown } from "lucide-react";
import AnimatedText from "../ui/AnimatedText";

export default function HeroText({ motionEnabled }) {
  return (
    <div className="hero-copy" data-parallax="title" data-reveal>
      <div className="eyebrow hero-eyebrow" data-hero-fade>
        <span className="status-dot" /> AT THE INTERSECTION OF WHAT’S NEXT
      </div>
      <h1 aria-label="Creating what comes next."><ScrollRevealText>
        <span className="hero-line">
          <span data-hero-line>Creating</span>
        </span>
        <span className="hero-line">
          <span data-hero-line>what comes</span>
        </span>
        <span className="hero-line">
          <span data-hero-line className="last-line">
            <AnimatedText
              as="span"
              decorative
              text="next."
              className="hero-typewriter"
              motionEnabled={motionEnabled}
            />
          </span>
        </span>
      </ScrollRevealText></h1>
      <p className="hero-description" data-hero-fade><ScrollRevealText>
        NavQriti advances research, technology, and innovation through scientific discovery, product development, and strategic consulting.
      </ScrollRevealText></p>
      <div className="hero-actions" data-hero-fade>
        <a className="text-link" href="#frontiers">
          Discover AI & Quantum <ArrowDown size={16} />
        </a>
      </div>
    </div>
  );
}
