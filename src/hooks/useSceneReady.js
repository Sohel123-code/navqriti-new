import { useEffect, useState } from 'react';
import useEnhancedVisuals from './useEnhancedVisuals';
import { ensureWebGL, getSceneBudget } from '../utils/deviceProfile';

// All optional scene imports pass this gate before allocating a GPU context.
export default function useSceneReady(ref, delay = 350) {
  const [ready, setReady] = useState(false);
  const enhanced = useEnhancedVisuals();
  const budget = getSceneBudget();
  useEffect(() => {
    if (ready || !enhanced) return;
    // Slow devices and connections get more breathing room before GPU work starts.
    const wait = budget.tier === 'low' ? delay * 2 : delay;
    let timer, idle;
    let visible = false;
    const cancel = () => { clearTimeout(timer); if (idle) window.cancelIdleCallback?.(idle); };
    const schedule = () => {
      cancel();
      if (!visible || document.documentElement.hasAttribute('data-route-changing')) return;
      timer = setTimeout(() => {
        const finish = () => {
          if (!visible || document.documentElement.hasAttribute('data-route-changing')) return;
          ensureWebGL();
          // Complete the attempt even when unsupported so callers rerender
          // using the updated fallback budget instead of waiting indefinitely.
          setReady(true);
        };
        if (window.requestIdleCallback) idle = window.requestIdleCallback(finish, { timeout: 1800 });
        else finish();
      }, wait);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }, { rootMargin: '100px' });
    if (ref.current) observer.observe(ref.current);
    document.addEventListener('navqriti:route-ready', schedule);
    return () => { cancel(); observer.disconnect(); document.removeEventListener('navqriti:route-ready', schedule); };
  }, [ref, ready, delay, enhanced, budget.tier]);
  return ready && enhanced;
}
