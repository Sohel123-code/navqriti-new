import Hero from "../components/hero/Hero";
import About from "../components/sections/About";
import StorySlides from "../components/sections/StorySlides";
import Technology from "../components/sections/Technology";
import Industries from "../components/sections/Industries";
import { startTransition, Suspense, useEffect, useState } from "react";
import useMediaQuery from "../hooks/useMediaQuery";

function DeferredSections({ children }) {
  const mobile = useMediaQuery("(max-width: 900px), (pointer: coarse)");
  const [contentReady, setContentReady] = useState(false);
  useEffect(() => {
    if (!mobile) return;
    // Give the full-height hero a paint before mounting below-fold content.
    // No scroll gate or long idle timeout: anchors/content follow next task.
    let timer;
    const frame = requestAnimationFrame(() => {
      timer = setTimeout(() => startTransition(() => setContentReady(true)), 0);
    });
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
  }, [mobile]);
  return !mobile || contentReady ? children : null;
}

export default function Home({ motionEnabled, toggleMotion, initialContent = false }) {
  const sections = <>
    <Suspense fallback={null}><Technology motionEnabled={motionEnabled} /></Suspense>
    <Suspense fallback={null}><About motionEnabled={motionEnabled} /></Suspense>
    <Suspense fallback={null}><StorySlides motionEnabled={motionEnabled} /><Industries /></Suspense>
  </>;
  return (
    <main id="main">
      <Hero
        motionEnabled={motionEnabled}
        toggleMotion={toggleMotion}
      />
      {initialContent ? sections : <DeferredSections>{sections}</DeferredSections>}
    </main>
  );
}
