import { useContext, useEffect, useRef } from 'react';
import { MotionPreferenceContext } from '../../animations/MotionPreferenceContext';
import { observeReveal } from '../../animations/reveal';
import './text-effects.css';

export default function ScrollRevealText({ children }) {
  const ref = useRef(null);
  const enabled = useContext(MotionPreferenceContext);
  useEffect(() => {
    if (!enabled || ref.current.closest('[data-scroll-reveal], [data-reveal]')) return;
    return observeReveal(ref.current);
  }, [enabled]);
  return <span className="text-reveal" ref={ref}>{children}</span>;
}
