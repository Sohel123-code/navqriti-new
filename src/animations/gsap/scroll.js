// Reversible fades for existing DOM groups. Only opacity is changed so Three.js,
// typewriters, video scaling and cinematic transforms retain their own motion.
// AI/Quantum's Framer ScrollReveal groups already own their scroll animation.
export function createScrollReveals(scope) {
  const records = new Map();
  let frame = 0;
  let dirty = true;
  let disposed = false;
  let viewport = window.innerHeight;
  const clamp = value => Math.min(1, Math.max(0, value));
  const smooth = value => value * value * (3 - 2 * value);
  const schedule = () => {
    if (!frame && !disposed) frame = requestAnimationFrame(draw);
  };
  const invalidate = () => { dirty = true; schedule(); };
  const resize = new ResizeObserver(invalidate);
  const ambient = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      target.dataset.inView = String(isIntersecting);
    });
  });
  const ambientElements = new Set();
  const restore = (element, record) => {
    if (record.opacity) element.style.setProperty("opacity", record.opacity, record.priority);
    else element.style.removeProperty("opacity");
  };
  const scan = () => {
    for (const [element, record] of records) {
      if (!scope.contains(element)) {
        restore(element, record);
        resize.unobserve(element);
        records.delete(element);
      }
    }
    for (const element of scope.querySelectorAll("[data-reveal]")) {
      // Avoid multiplying opacity on nested groups or existing Framer reveals.
      if (records.has(element) || element.closest("[data-scroll-reveal]") ||
          element.parentElement.closest("[data-reveal]")) continue;
      records.set(element, {
        opacity: element.style.getPropertyValue("opacity"),
        priority: element.style.getPropertyPriority("opacity"),
        top: 0, height: 0, last: null,
      });
      resize.observe(element);
    }
    for (const element of ambientElements) {
      if (!scope.contains(element)) { ambient.unobserve(element); ambientElements.delete(element); }
    }
    for (const element of scope.querySelectorAll("[data-ambient]")) {
      if (!ambientElements.has(element)) { ambientElements.add(element); ambient.observe(element); }
    }
    invalidate();
  };
  function draw() {
    frame = 0;
    if (disposed || document.hidden || document.querySelector("dialog[open]")) return;
    if (dirty) {
      viewport = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      for (const [element, record] of records) {
        // Layout offsets ignore the parallax/scale transforms on the same group.
        let node = element;
        record.top = 0;
        while (node) { record.top += node.offsetTop; node = node.offsetParent; }
        record.height = element.offsetHeight;
        // The final footer row cannot travel to the middle of the viewport.
        // Finish its entrance at the furthest reachable scroll position.
        record.entryEnd = Math.max(.001, Math.min(.15,
          (documentHeight - record.top) / (viewport + record.height)));
      }
      dirty = false;
    }
    const y = window.scrollY;
    for (const [element, record] of records) {
      const progress = clamp((y + viewport - record.top) / (viewport + record.height));
      const opacity = element.contains(document.activeElement) ? 1
        : progress < record.entryEnd ? smooth(progress / record.entryEnd)
        : progress > .8 ? smooth((1 - progress) / .2) : 1;
      const value = opacity.toFixed(4);
      if (record.last !== value) { element.style.opacity = value; record.last = value; }
    }
  }
  const mutations = new MutationObserver(scan);
  mutations.observe(scope, { childList: true, subtree: true });
  // Closing a native menu/form restores the scroll position; then refresh fades.
  const dialogs = new MutationObserver(schedule);
  dialogs.observe(scope, { attributes: true, subtree: true, attributeFilter: ["open"] });
  resize.observe(scope);
  scan();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", invalidate, { passive: true });
  scope.addEventListener("focusin", schedule);
  scope.addEventListener("focusout", schedule);
  document.addEventListener("visibilitychange", invalidate);
  document.addEventListener("navqriti:route-ready", invalidate);
  document.fonts.ready.then(() => { if (!disposed) invalidate(); });
  return {
    revert() {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      ambient.disconnect();
      mutations.disconnect();
      dialogs.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", invalidate);
      scope.removeEventListener("focusin", schedule);
      scope.removeEventListener("focusout", schedule);
      document.removeEventListener("visibilitychange", invalidate);
      document.removeEventListener("navqriti:route-ready", invalidate);
      records.forEach((record, element) => restore(element, record));
      ambientElements.forEach(element => delete element.dataset.inView);
    },
  };
}
