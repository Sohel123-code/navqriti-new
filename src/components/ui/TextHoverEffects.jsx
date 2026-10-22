import { useContext, useEffect, useRef } from "react";
import { animate } from "framer-motion";
import { MotionPreferenceContext } from "../../animations/MotionPreferenceContext";
import "./text-effects.css";

// AliThemes TextHoverEffects: neighbor-aware spring and color ripple.
export default function TextHoverEffects({ text }) {
  const enabled = useContext(MotionPreferenceContext);
  const ref = useRef(null);
  useEffect(() => {
    if (!enabled || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const host = ref.current;
    const letters = [...host.querySelectorAll("hover-letter")];
    const controls = new Map();
    let affected = new Set();
    const update = center => {
      const next = new Set();
      if (center >= 0) for (let i = Math.max(0, center - 2); i <= Math.min(letters.length - 1, center + 2); i++) next.add(i);
      new Set([...affected, ...next]).forEach(index => {
        const strength = next.has(index) ? 1 - Math.abs(center - index) / 3 : 0;
        controls.get(index)?.stop();
        controls.set(index, animate(letters[index], { y: -4 * strength, scaleY: 1 + .14 * strength, color: strength ? (index === center ? "#67e8f9" : "#c4b5fd") : "var(--hover-base)" }, { type: "spring", stiffness: 240, damping: 20 }));
      });
      affected = next;
    };
    host.style.setProperty("--hover-base", getComputedStyle(host).color);
    const move = event => { const letter = event.target.closest("hover-letter"); update(letter ? letters.indexOf(letter) : -1); };
    const leave = () => update(-1);
    host.addEventListener("pointerover", move); host.addEventListener("pointerleave", leave);
    return () => { controls.forEach(control => control.stop()); host.removeEventListener("pointerover", move); host.removeEventListener("pointerleave", leave); letters.forEach(letter => letter.removeAttribute("style")); };
  }, [enabled, text]);
  return <hover-text ref={ref} data-text-hover><span className="text-effect-accessible">{text}</span><hover-visual aria-hidden="true">{text.split(/(\s+)/).map((word, i) => /^\s+$/.test(word) ? word : <hover-word key={i}><reveal-word>{Array.from(word).map((letter, j) => <hover-letter key={j}>{letter}</hover-letter>)}</reveal-word></hover-word>)}</hover-visual></hover-text>;
}
