import { getRoute } from "./routes";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Discover", children: [
    { label: "About Us", href: "/about" },
    { label: "Research & Technology", href: "/research-technology" },
    { label: "Artificial Intelligence", href: "/artificial-intelligence" },
  ] },
  { label: "Offerings", children: [
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "Platforms", href: "/platforms" },
  ] },
  { label: "Collaborate", children: [
    { label: "Institutional Solutions", href: "/solutions" },
    { label: "Partnerships", href: "/partnerships" },
  ] },
];

export function navigationForPage(pathname) {
  const route = getRoute(pathname);
  const items = navigation.map(item => {
    if (!item.children) return item;
    const children = item.children.flatMap(link => route?.kind === "offering-detail" && pathname.startsWith(`${link.href}/`)
      ? [link, { label: route.title, href: route.path }]
      : [link]);
    return {
      ...item,
      active: children.some(link => link.href === pathname),
      children,
    };
  });
  if (route?.kind === "legal") items.push({ label: route.title, href: route.path });
  return items;
}
