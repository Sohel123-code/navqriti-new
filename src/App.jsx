import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { MotionPreferenceContext } from "./animations/MotionPreferenceContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
const ContactForm = lazy(() => import("./components/forms/ContactForm"));
const Contact = lazy(loadContact);
import ModulePage from "./pages/ModulePage";
import { getRoute } from "./data/routes";
import { readMotionPreference, saveMotionPreference } from "./data/privacyPreferences";
import RouteTransition from "./components/layout/RouteTransition";
const Home = lazy(loadHome);
import useMediaQuery from "./hooks/useMediaQuery";
import useLenis from "./hooks/useLenis";
import useHashNavigation from "./hooks/useHashNavigation";
import useOffscreenPause from "./hooks/useOffscreenPause";
import { createCinematicScroll } from "./animations/gsap/parallax";
import { createScrollReveals } from "./animations/gsap/scroll";

import { loadHome, loadContact, loadAI, loadResearch, loadProducts, loadServices, loadPlatforms, loadOfferingDetail, loadAbout, loadSolutions, loadPartnerships, loadLegal, normalizePath } from "./pages/pageLoaders";

const ArtificialIntelligence = lazy(loadAI);
const serverPreference = () => null;
const subscribePreference = notify => {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
};
const ResearchTechnology = lazy(loadResearch);
const offeringPages = { products: lazy(loadProducts), services: lazy(loadServices), platforms: lazy(loadPlatforms), "offering-detail": lazy(loadOfferingDetail), about: lazy(loadAbout), solutions: lazy(loadSolutions), partnerships: lazy(loadPartnerships), legal: lazy(loadLegal) };

function PageScrolling({ motionEnabled, pathname }) {
  useLenis(motionEnabled, pathname);
  return null;
}

function HomeScrollEffects({ scope }) {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  useEffect(() => {
    if (finePointer) return createCinematicScroll(scope.current);
  }, [finePointer, scope]);
  return null;
}

export default function App({ initialPath, initialPage: InitialPage }) {
  const appRef = useRef(null);
  const [pathname, setPathname] = useState(() => normalizePath(initialPath ?? window.location.pathname));
  const isAIPage = pathname === "/artificial-intelligence";
  const isResearchPage = pathname === "/research-technology";
  const isContactPage = /^\/contact\/?$/.test(pathname);
  const isHomePage = pathname === "/";
  const route = getRoute(pathname);
  const initial = InitialPage && initialPath === pathname;
  const Page = initial ? InitialPage : isHomePage ? Home : isAIPage ? ArtificialIntelligence
    : isResearchPage ? ResearchTechnology : isContactPage ? Contact : offeringPages[route?.kind] ?? ModulePage;
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const savedPreference = useSyncExternalStore(subscribePreference, readMotionPreference, serverPreference);
  const [sessionPreference, updateMotionPreference] = useState(null);
  const motionPreference = sessionPreference ?? savedPreference;
  const setMotionPreference = value => { updateMotionPreference(value); saveMotionPreference(value); };
  const [contactOpen, setContactOpen] = useState(false);
  const [contactInterest, setContactInterest] = useState("General enquiry");
  const [announcement, setAnnouncement] = useState("");
  const previousPath = useRef(pathname);
  const navigate = useCallback(path => { setContactOpen(false); setPathname(path); }, []);
  const motionEnabled = motionPreference ?? !reducedMotion;
  useHashNavigation();
  useOffscreenPause(pathname);
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => root.toggleAttribute("data-page-hidden", document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    // Announce the new page and move focus to its main region for keyboard users.
    // The title effect runs after this one, so build the same string here.
    setAnnouncement(
      pathname === "/" ? "NavQriti — Creating What Comes Next." : `NavQriti — ${getRoute(pathname)?.title ?? "Page not found"}`,
    );
    const main = document.getElementById(isAIPage ? "ai-main" : isResearchPage ? "research-main" : "main");
    if (!main) return;
    main.setAttribute("tabindex", "-1");
    main.focus({ preventScroll: true });
  }, [pathname, isAIPage, isResearchPage]);
  useEffect(() => {
    if (!motionEnabled) return;
    const reveals = createScrollReveals(appRef.current);
    return () => reveals.revert();
  }, [motionEnabled, pathname]);
  useLayoutEffect(() => {
    if (normalizePath(window.location.pathname) !== window.location.pathname.replace(/\/$/, "") && window.location.pathname !== "/") {
      window.history.replaceState(window.history.state, "", `${pathname}${window.location.search}${window.location.hash}`);
    }
    document.documentElement.toggleAttribute("data-detail-page", pathname !== "/");
  }, [pathname]);
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#050505");
    if (pathname === "/") document.title = "NavQriti \u2014 Creating What Comes Next.";
    else document.title = `NavQriti — ${getRoute(pathname)?.title ?? "Page not found"}`;
  }, [pathname]);
  const onContact = (interest = "General enquiry") => { setContactInterest(interest); setContactOpen(true); };
  const page = <Page pathname={pathname} route={route} initialContent={Boolean(initial)}
    motionEnabled={motionEnabled} toggleMotion={() => setMotionPreference(!motionEnabled)} onContact={onContact} />;
  const content = isHomePage ? page : <div key={pathname} className="detail-entrance">{page}</div>;
  return (
      <MotionPreferenceContext.Provider value={motionEnabled}>
      <div
        ref={appRef}
        className={`app ${isHomePage ? "app--home" : "app--detail"} ${motionEnabled ? "" : "motion-paused"}`}
      >
        <Navbar pathname={pathname} key={`navigation:${pathname}`} dark mainId={isAIPage ? "ai-main" : isResearchPage ? "research-main" : "main"} />
        {initial ? content : <Suspense fallback={<div className="detail-loading" role="status" aria-label="Loading page"><span aria-hidden="true" /></div>}>{content}</Suspense>}
        <PageScrolling motionEnabled={motionEnabled} pathname={pathname} />
        {isHomePage && motionEnabled && <HomeScrollEffects scope={appRef} />}
        <Footer key={`footer:${pathname}`} pathname={pathname} motionEnabled={motionEnabled} dark />
        {isContactPage && contactOpen && <Suspense fallback={null}><ContactForm key={contactInterest} initialInterest={contactInterest} dark open={contactOpen} onClose={() => setContactOpen(false)} /></Suspense>}
      </div>
      <div className="a11y-status" role="status" aria-live="polite">{announcement}</div>
      <RouteTransition motionEnabled={motionEnabled} onNavigate={navigate} />
      </MotionPreferenceContext.Provider>
  );
}
