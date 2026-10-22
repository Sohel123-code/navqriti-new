// Shared by the client router and the static build. Reserved modules can be
// implemented here without changing their public URLs or the shared navigation.
export const routes = [
  { path: "/", title: "Home", kind: "home" },
  { path: "/about", title: "About Us", kind: "about", related: [["Company introduction", "/#about"]] },
  { path: "/research-technology", title: "Research & Technology", kind: "research" },
  { path: "/artificial-intelligence", title: "Artificial Intelligence", kind: "ai" },
  { path: "/products", title: "Products", kind: "products" },
  { path: "/products/deeptech-career-compass", title: "DeepTech Discovery & Career Compass", kind: "offering-detail" },
  { path: "/products/nxtmove", title: "NXTMOVE", kind: "offering-detail" },
  { path: "/services", title: "Services", kind: "services" },
  { path: "/platforms", title: "Platforms", kind: "platforms" },
  { path: "/platforms/nyeras-lms", title: "Nyeras LMS with Extended AI", kind: "offering-detail" },
  { path: "/solutions", title: "Institutional Solutions", kind: "solutions", related: [["AI institutional support", "/artificial-intelligence#ai-ecosystem"], ["Research collaboration", "/research-technology#research-collaboration"]] },
  { path: "/partnerships", title: "Partnerships", kind: "partnerships", related: [["Our collaboration approach", "/#collaborate"], ["Contact our team", "/contact"]] },
  { path: "/contact", title: "Contact", kind: "contact" },
  { path: "/privacy-policy", title: "Privacy Policy", kind: "legal" },
  { path: "/terms", title: "Terms of Use", kind: "legal" },
  { path: "/cookie-preferences", title: "Cookie Preferences", kind: "legal" },
];
export const routeAliases = { "/ai": "/artificial-intelligence", "/quantum": "/research-technology" };
export const normalizePath = path => {
  const clean = path.replace(/\/+$/, "") || "/";
  return routeAliases[clean] ?? clean;
};
export const getRoute = path => routes.find(route => route.path === normalizePath(path));
