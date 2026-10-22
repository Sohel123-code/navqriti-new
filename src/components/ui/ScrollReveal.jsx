import { useRef, useState } from "react";
import { motion as Motion, useScroll, useTransform } from "framer-motion";

// Scroll position, rather than a one-time timer, controls entry and exit.
// The same path plays backwards when the visitor scrolls back up.
export default function ScrollReveal({ children, motionEnabled, className = "", as = "div", style, variant = "subtle", order = 0 }) {
  const ref = useRef(null);
  const [focused, setFocused] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const cinematic = variant === "cinematic";
  // Finish entry inside the viewport, then begin exit as content approaches
  // the header. Small per-card offsets reveal a row progressively on scroll.
  const stagger = cinematic ? Math.min(order, 2) * .035 : 0;
  const range = cinematic ? [stagger, .32 + stagger, .66 + stagger, 1] : [0, .15, .8, 1];
  const opacity = useTransform(scrollYProgress, range, [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, range, cinematic ? [64, 0, 0, -48] : [28, 0, 0, -24]);
  const scale = useTransform(scrollYProgress, range, cinematic ? [.95, 1, 1, .97] : [.98, 1, 1, .985]);
  const Element = as === "article" ? Motion.article : Motion.div;
  return <Element ref={ref} className={className} data-scroll-reveal data-reveal-variant={variant}
    style={{ ...style, opacity: motionEnabled && !focused ? opacity : 1, y: motionEnabled ? y : 0, scale: motionEnabled ? scale : 1 }}
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    {children}
  </Element>;
}
