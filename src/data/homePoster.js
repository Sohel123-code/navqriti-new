const base = "/images/hero/navqriti-orbit-mobile";

// Keep the HTML preload and the React picture on the same responsive candidate.
export const homePosterSizes = "168px";
export const tabletPosterMedia = "(min-width: 768px) and (max-width: 1024px) and (orientation: portrait)";
export const tabletPosterSizes = "calc((100vw - 72px) / 2)";
export const tabletPosterSrcSet = [400, 800, 1122].map(width =>
  `/images/hero/navqriti-orbit${width === 1122 ? "" : "-" + width}.webp ${width}w`
).join(", ");
export const homePosterSrcSet = [
  `${base}-1x.webp 168w`,
  `${base}-small.webp 320w`,
  `${base}-2x.webp 336w`,
  `${base}.webp 573w`,
].join(", ");
