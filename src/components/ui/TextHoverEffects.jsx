import { useContext, useEffect, useRef } from "react";
import { MotionPreferenceContext } from "../../animations/MotionPreferenceContext";
import useMediaQuery from "../../hooks/useMediaQuery";
import "./text-effects.css";

// Neighbor-aware lift and color ripple. Native transitions avoid loading the
// animation engine on the homepage just for a pointer-only enhancement.
export default function TextHoverEffects({ text, typingOffset }) {
  const enabled = useContext(MotionPreferenceContext);
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const ref = useRef(null);
  useEffect(() => {
    if (!enabled || !canHover) return;
    const host = ref.current;
    const letters = [...host.querySelectorAll("hover-letter")];
    let affected = new Set();
    const update = center => {
      const next = new Set();
      if (center >= 0) for (let i = Math.max(0, center - 2); i <= Math.min(letters.length - 1, center + 2); i++) next.add(i);
      new Set([...affected, ...next]).forEach(index => {
        const strength = next.has(index) ? 1 - Math.abs(center - index) / 3 : 0;
        letters[index].style.transform = strength ? `translateY(${-4 * strength}px) scaleY(${1 + .14 * strength})` : "";
        letters[index].style.color = strength ? (index === center ? "#67e8f9" : "#c4b5fd") : "";
      });
      affected = next;
    };
    const move = event => { const letter = event.target.closest("hover-letter"); update(letter ? letters.indexOf(letter) : -1); };
    const leave = () => update(-1);
    host.addEventListener("pointerover", move); host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointerover", move);
      host.removeEventListener("pointerleave", leave);
      update(-1);
    };
  }, [enabled, text, canHover]);
  const typing = typingOffset !== undefined;
  if (!canHover && !typing) return <hover-text ref={ref}>{text}</hover-text>;
  const Glyph = canHover ? "hover-letter" : "span";
  return <hover-text ref={ref} data-text-hover={canHover || undefined}>
    <span className="text-effect-accessible">{text}</span>
    <hover-visual aria-hidden="true">
      {Array.from(text.matchAll(/\S+|\s+/gu), ({ 0: word, index }) =>
        /^\s/u.test(word) ? word : <hover-word key={index}><reveal-word>
          {Array.from(word, (letter, j) => <Glyph key={j}
            style={typing ? { "--hero-index": typingOffset + index + j } : undefined}>{letter}</Glyph>)}
        </reveal-word></hover-word>
      )}
    </hover-visual>
  </hover-text>;
}
