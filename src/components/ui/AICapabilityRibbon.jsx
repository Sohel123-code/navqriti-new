import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { aiCapabilities } from "../../data/aiCapabilities";
import useSceneReady from "../../hooks/useSceneReady";
import useEnhancedVisuals from "../../hooks/useEnhancedVisuals";
import SceneBoundary from "./SceneBoundary";
import "../../ai-capability-ribbon.css";

const CapabilityRibbonScene = lazy(() => import("../../three/scenes/CapabilityRibbonScene"));
const count = aiCapabilities.length;
const wrap = value => ((value % count) + count) % count;

export default function AICapabilityRibbon({ motionEnabled }) {
  const [selected, setSelected] = useState(0);
  const playhead = useRef(0);
  const fallback = useRef(null);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const root = useRef(null);
  const drag = useRef(null);
  const sceneReady = useSceneReady(root);
  const enhanced = useEnhancedVisuals();
  const capability = aiCapabilities[selected];
  const playing = motionEnabled && !paused;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .25 });
    observer.observe(root.current);
    const onVisibility = () => setPageVisible(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", onVisibility); };
  }, []);

  useEffect(() => {
    if (!playing || !visible || !pageVisible || focused || dragging) return;
    if (!enhanced) {
      const timer = setInterval(() => {
        playhead.current = Math.round(playhead.current) + 1;
        setSelected(wrap(playhead.current));
      }, 5000);
      return () => clearInterval(timer);
    }
    let frame, last = performance.now(), lastIndex = wrap(Math.round(playhead.current));
    const advance = now => {
      const dt = Math.min((now - last) / 1000, .05);
      last = now;
      // A continuous conveyor, not a timer followed by a stationary slide.
      playhead.current += dt / 5;
      const nearest = Math.round(playhead.current);
      fallback.current?.style.setProperty("--drift", playhead.current - nearest);
      const index = wrap(nearest);
      if (index !== lastIndex) { lastIndex = index; setSelected(index); }
      frame = requestAnimationFrame(advance);
    };
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [playing, visible, pageVisible, focused, dragging, enhanced]);

  const jump = value => {
    playhead.current = value;
    fallback.current?.style.setProperty("--drift", 0);
    setSelected(wrap(Math.round(value)));
  };
  const step = direction => jump(Math.round(playhead.current) + direction);
  const select = index => {
    const current = Math.round(playhead.current);
    let delta = index - wrap(current);
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    jump(current + delta);
  };
  const onKeyDown = (event, index) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? count - 1 : wrap(index + (event.key === "ArrowRight" ? 1 : -1));
    select(next);
    root.current.querySelector(`#capability-tab-${next}`)?.focus();
  };
  const finishDrag = event => {
    const start = drag.current;
    drag.current = null;
    setDragging(false);
    if (!start || event.type === "pointercancel") return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  };

  return <div ref={root} className="ai-capability-ribbon" role="region" aria-roledescription="carousel" aria-label="AI capabilities"
    onPointerDownCapture={() => setFocused(false)}
    onFocusCapture={event => setFocused(event.target.matches(":focus-visible"))}
    onKeyDownCapture={() => setFocused(true)}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div className="capability-ribbon-top"><span className="ai-mini">NAVQRITI / AI CAPABILITIES</span><span className="ai-mini">0{selected + 1} / 0{count}</span></div>
    <div className="capability-ribbon-stage" aria-hidden="true"
      onPointerDown={event => { if (event.button !== 0) return; drag.current = { x: event.clientX, y: event.clientY }; setDragging(true); event.currentTarget.setPointerCapture(event.pointerId); }}
      onPointerUp={finishDrag} onPointerCancel={finishDrag}>
      {enhanced ? <div ref={fallback} className="capability-ribbon-fallback">{[-2, -1, 0, 1, 2].map(offset => <div key={offset} style={{ "--offset": offset }}><img src={aiCapabilities[wrap(selected + offset)].image} alt="" loading="lazy" draggable="false" /></div>)}</div> :
        <img className="capability-still" src={capability.image} alt="" loading="lazy" draggable="false" />}
      {sceneReady && motionEnabled && <SceneBoundary><Suspense fallback={null}><CapabilityRibbonScene playhead={playhead} moving={playing && visible && pageVisible && !focused && !dragging} /></Suspense></SceneBoundary>}
      <span className="capability-ribbon-hint">DRAG TO EXPLORE</span>
    </div>
    <div className="capability-ribbon-bottom">
      <div className="capability-ribbon-copy" id="capability-panel" role="tabpanel" aria-labelledby={`capability-tab-${selected}`}>
        <div key={selected} className={motionEnabled ? "capability-copy-enter" : ""}><span className="ai-mini">{capability.label}</span><h3>{capability.title}</h3><p>{capability.text}</p></div>
      </div>
      <div className="capability-ribbon-controls">
        <button onClick={() => step(-1)} aria-label="Previous AI capability"><ArrowLeft size={18} /></button>
        <button onClick={() => step(1)} aria-label="Next AI capability"><ArrowRight size={18} /></button>
        {motionEnabled && <button onClick={() => setPaused(value => !value)} aria-label={paused ? "Play capability carousel" : "Pause capability carousel"}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>}
      </div>
    </div>
    <div className="capability-ribbon-tabs" role="tablist" aria-label="AI capability explorer">{aiCapabilities.map((item, index) => <button key={item.name} id={`capability-tab-${index}`} role="tab" aria-selected={selected === index} aria-controls="capability-panel" tabIndex={selected === index ? 0 : -1} onClick={() => select(index)} onKeyDown={event => onKeyDown(event, index)}><span>0{index + 1}</span>{item.name}</button>)}</div>
  </div>;
}
