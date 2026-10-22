import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { MotionPreferenceContext } from "./animations/MotionPreferenceContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ContactForm from "./components/forms/ContactForm";
import CursorDotTrail from "./components/ui/CursorDotTrail";
import Contact from "./pages/Contact";
import ModulePage from "./pages/ModulePage";
import { getRoute } from "./data/routes";
import { readMotionPreference, saveMotionPreference } from "./data/privacyPreferences";
import "./navigation.css";
import RouteTransition from "./components/layout/RouteTransition";
import Home from "./pages/Home";
import useMediaQuery from "./hooks/useMediaQuery";
import useLenis from "./hooks/useLenis";
import useHashNavigation from "./hooks/useHashNavigation";
import { createCinematicScroll } from "./animations/gsap/parallax";
import { createScrollReveals } from "./animations/gsap/scroll";
import "./page-transitions.css";

import { loadAI, loadResearch, loadProducts, loadServices, loadPlatforms, loadOfferingDetail, loadAbout, loadSolutions, loadPartnerships, loadLegal, normalizePath } from "./pages/pageLoaders";

const ArtificialIntelligence = lazy(loadAI);
const ResearchTechnology = lazy(loadResearch);
const offeringPages = { products: lazy(loadProducts), services: lazy(loadServices), platforms: lazy(loadPlatforms), "offering-detail": lazy(loadOfferingDetail), about: lazy(loadAbout), solutions: lazy(loadSolutions), partnerships: lazy(loadPartnerships), legal: lazy(loadLegal) };

export default function App() {
  const appRef = useRef(null);
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname));
  const isAIPage = pathname === "/artificial-intelligence";
  const isResearchPage = pathname === "/research-technology";
  const isContactPage = /^\/contact\/?$/.test(pathname);
  const isDetailPage = isAIPage || isResearchPage;
  const dark = pathname !== "/";
  const route = getRoute(pathname);
  const OfferingPage = offeringPages[route?.kind];
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [motionPreference, updateMotionPreference] = useState(readMotionPreference);
  const setMotionPreference = value => { updateMotionPreference(value); saveMotionPreference(value); };
  const [contactOpen, setContactOpen] = useState(false);
  const [contactInterest, setContactInterest] = useState("General enquiry");
  const navigate = useCallback(path => { setContactOpen(false); setPathname(path); }, []);
  const motionEnabled = motionPreference ?? !reducedMotion;
  useLenis(motionEnabled, pathname);
  useHashNavigation();
  useLayoutEffect(() => {
    if (!motionEnabled) return;
    const reveals = createScrollReveals(appRef.current);
    return () => reveals.revert();
  }, [motionEnabled, pathname]);
  useLayoutEffect(() => {
    if (motionEnabled && pathname === "/") return createCinematicScroll(appRef.current);
  }, [motionEnabled, pathname]);
  useLayoutEffect(() => {
    if (normalizePath(window.location.pathname) !== window.location.pathname.replace(/\/$/, "") && window.location.pathname !== "/") {
      window.history.replaceState(window.history.state, "", `${pathname}${window.location.search}${window.location.hash}`);
    }
    document.documentElement.toggleAttribute("data-detail-page", pathname !== "/");
  }, [pathname]);
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", pathname === "/" ? "#f7f7f5" : "#050505");
    if (pathname === "/") document.title = "NavQriti \u2014 Creating What Comes Next.";
    else document.title = `NavQriti — ${getRoute(pathname)?.title ?? "Page not found"}`;
  }, [pathname]);
  const onContact = (interest = "General enquiry") => { setContactInterest(interest); setContactOpen(true); };
  return (
    <MotionConfig reducedMotion={motionEnabled ? "never" : "always"}>
      <MotionPreferenceContext.Provider value={motionEnabled}>
      <div
        ref={appRef}
        className={`app ${dark ? "app--detail" : ""} ${motionEnabled ? "" : "motion-paused"}`}
      >
        <Navbar key={`navigation:${pathname}`} dark={dark} mainId={isAIPage ? "ai-main" : isResearchPage ? "research-main" : "main"} />
        {OfferingPage ? <Suspense fallback={<div className="detail-loading" role="status" aria-label="Loading page"><span aria-hidden="true" /></div>}><div key={pathname} className="detail-entrance"><OfferingPage pathname={pathname} motionEnabled={motionEnabled} toggleMotion={() => setMotionPreference(!motionEnabled)} /></div></Suspense> : isContactPage ? <div className="detail-entrance"><Contact onContact={onContact} /></div> : isDetailPage ? <Suspense fallback={<div className="detail-loading" role="status" aria-label="Loading page"><span aria-hidden="true" /></div>}><div className="detail-entrance">{isResearchPage ? <ResearchTechnology motionEnabled={motionEnabled} toggleMotion={() => setMotionPreference(!motionEnabled)} /> : <ArtificialIntelligence motionEnabled={motionEnabled} toggleMotion={() => setMotionPreference(!motionEnabled)} />}</div></Suspense> : pathname !== "/" ? <div key={pathname} className="detail-entrance"><ModulePage route={route} /></div> : <>
        <Home
          motionEnabled={motionEnabled}
          toggleMotion={() => setMotionPreference(!motionEnabled)}
        />
        </>}
        <Footer key={`footer:${pathname}`} motionEnabled={motionEnabled} dark={dark} />
        {isContactPage && <ContactForm key={contactInterest} initialInterest={contactInterest} dark open={contactOpen} onClose={() => setContactOpen(false)} motionEnabled={motionEnabled} />}
      </div>
      <CursorDotTrail motionEnabled={motionEnabled && dark && !contactOpen} />
      <RouteTransition motionEnabled={motionEnabled} onNavigate={navigate} />
      </MotionPreferenceContext.Provider>
    </MotionConfig>
  );
}
