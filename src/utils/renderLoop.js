// One animation loop per scene. It stops scheduling frames while the tab is
// hidden (battery) and caps the frame rate on low-end devices instead of
// rendering at full refresh rate.
export default function createRenderLoop(draw, { maxFps = 60 } = {}) {
  const budget = maxFps > 0 ? 1000 / maxFps : 0;
  let frame = 0;
  let running = false;
  let visible = true;
  let last = 0;

  const tick = (time) => {
    frame = requestAnimationFrame(tick);
    if (budget && time - last < budget) return;
    last = time;
    draw(time);
  };

  const start = () => {
    if (running || document.hidden || !visible) return;
    running = true;
    last = 0;
    frame = requestAnimationFrame(tick);
  };

  const stop = () => {
    if (!running) return;
    running = false;
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const onVisibilityChange = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVisibilityChange);
  start();

  return {
    start,
    stop,
    setVisible(value) {
      visible = value;
      if (visible) start();
      else stop();
    },
    dispose() {
      stop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    },
  };
}
