import { useEffect, useRef } from 'react';
import { observeReveal } from '../../animations/reveal';

export default function ScrollReveal({ children, motionEnabled, className = '', as: Tag = 'div', style, variant = 'subtle', order = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    if (motionEnabled && !ref.current.parentElement.closest('[data-scroll-reveal]')) return observeReveal(ref.current, Math.min(order, 2) * 45);
  }, [motionEnabled, order]);
  return <Tag ref={ref} className={className} data-scroll-reveal data-reveal-variant={variant} style={style}>{children}</Tag>;
}
