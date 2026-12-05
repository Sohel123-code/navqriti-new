const base = "/images/hero/navqriti-orbit-mobile";

// Keep the HTML preload and the React picture on the same responsive candidate.
export const homePosterSizes = "168px";
export const homePosterSrcSet = [
  `${base}-1x.webp 168w`,
  `${base}-small.webp 320w`,
  `${base}-2x.webp 336w`,
  `${base}.webp 573w`,
].join(", ");
