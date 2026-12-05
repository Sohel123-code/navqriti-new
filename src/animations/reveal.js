// One observer; content stays visible even if animation is interrupted.
const records = new Map();
let observer;
export function observeReveal(element, delay = 0) {
  if (!element || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  if (!observer) observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      const record = records.get(entry.target);
      if (!record) continue;
      record.animation = entry.target.animate(
        [{ opacity: .65, translate: '0 12px' }, { opacity: 1, translate: '0 0' }],
        { duration: 420, delay: record.delay, easing: 'cubic-bezier(.2,.7,.3,1)' },
      );
    }
  }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
  const record = { delay, animation: null };
  records.set(element, record);
  observer.observe(element);
  return () => { observer.unobserve(element); record.animation?.cancel(); records.delete(element); };
}
