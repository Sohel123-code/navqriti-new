// Share import promises between intent preloading and React.lazy.
import { getRoute, normalizePath } from "../data/routes";
export { normalizePath } from "../data/routes";
let home, contact;
export const loadHome = () => (home ??= import("./Home").catch(error => { home = null; throw error; }));
export const loadContact = () => (contact ??= import("./Contact").catch(error => { contact = null; throw error; }));
let ai;
let research;
let products, services, platforms, offeringDetail;
let about, solutions, partnerships, legal;
export const loadAbout = () => (about ??= import("./About").catch(error => { about = null; throw error; }));
export const loadSolutions = () => (solutions ??= import("./InstitutionalSolutions").catch(error => { solutions = null; throw error; }));
export const loadPartnerships = () => (partnerships ??= import("./Partnerships").catch(error => { partnerships = null; throw error; }));
export const loadLegal = () => (legal ??= import("./Legal").catch(error => { legal = null; throw error; }));
export const loadProducts = () => (products ??= import("./Products").catch(error => { products = null; throw error; }));
export const loadServices = () => (services ??= import("./Services").catch(error => { services = null; throw error; }));
export const loadPlatforms = () => (platforms ??= import("./Platforms").catch(error => { platforms = null; throw error; }));
export const loadOfferingDetail = () => (offeringDetail ??= import("./OfferingDetail").catch(error => { offeringDetail = null; throw error; }));
export const loadAI = () => (ai ??= import("./ArtificialIntelligence").catch(error => { ai = null; throw error; }));
export const loadResearch = () => (research ??= import("./ResearchTechnology").catch(error => { research = null; throw error; }));
export const isPagePath = path => Boolean(getRoute(path));
let poster;
export function preloadPage(path) {
  if (normalizePath(path) === "/artificial-intelligence" && !poster) {
    poster = new Image();
    poster.src = window.innerWidth < 768 ? "/images/ai/orb-poster-mobile.webp" : "/images/ai/orb-poster.webp";
  }
  return loadPage(path);
}

// Rendering an entry reuses its page import without starting a browser prefetch.
export function loadPage(path) {
  switch (normalizePath(path)) {
    case "/": return loadHome();
    case "/contact": return loadContact();
    case "/artificial-intelligence": return loadAI();
    case "/research-technology": return loadResearch();
    case "/about": return loadAbout();
    case "/solutions": return loadSolutions();
    case "/partnerships": return loadPartnerships();
    case "/privacy-policy":
    case "/terms":
    case "/cookie-preferences": return loadLegal();
    case "/products": return loadProducts();
    case "/services": return loadServices();
    case "/platforms": return loadPlatforms();
    case "/products/deeptech-career-compass":
    case "/products/nxtmove":
    case "/platforms/nyeras-lms": return loadOfferingDetail();
    default: return Promise.resolve();
  }
}
