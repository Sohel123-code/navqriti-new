// Open immediately. A short grace period lets the pointer cross a card edge.
const CLOSE_DELAY = 100;
const timers = new WeakMap();

export function openHoverDetails(event) {
  if (event.pointerType !== "mouse") return;
  const details = event.currentTarget.querySelector("details");
  if (!details) return;
  clearTimeout(timers.get(details));
  details.dataset.hover = "true";
  details.open = true;
}

export function closeHoverDetails(event) {
  if (event.pointerType !== "mouse") return;
  const details = event.currentTarget.querySelector("details");
  if (!details) return;
  clearTimeout(timers.get(details));
  timers.set(details, setTimeout(() => {
    delete details.dataset.hover;
    details.open = false;
  }, CLOSE_DELAY));
}
