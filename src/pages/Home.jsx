import Hero from "../components/hero/Hero";
import About from "../components/sections/About";
import StorySlides from "../components/sections/StorySlides";
import Technology from "../components/sections/Technology";
import Industries from "../components/sections/Industries";
import { startTransition, useEffect, useState } from "react";
import useMediaQuery from "../hooks/useMediaQuery";

export default function Home({ motionEnabled, toggleMotion, initialContent = false }) {
  const mobile = useMediaQuery("(max-width: 900px), (pointer: coarse)");
  const [contentReady, setContentReady] = useState(initialContent);
  useEffect(() => {
    if (initialContent || !mobile) return;
    // Give the full-height hero a paint before mounting below-fold content.
    // No scroll gate or long idle timeout: anchors/content follow next task.
    let timer;
    const frame = requestAnimationFrame(() => {
      timer = setTimeout(() => startTransition(() => setContentReady(true)), 0);
    });
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
  }, [mobile, initialContent]);
  return (
    <main id="main">
      <Hero
        motionEnabled={motionEnabled}
        toggleMotion={toggleMotion}
      />
      {(!mobile || contentReady) && <><Technology motionEnabled={motionEnabled} />
      <About motionEnabled={motionEnabled} />
      <StorySlides motionEnabled={motionEnabled} />
      <Industries /></>}
    </main>
  );
}
