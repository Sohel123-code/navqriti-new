// Re-encode original posters, preserving alpha/artwork, plus a smaller phone
// candidate. The browser keeps the full mobile image for high-density screens.
// Uses the project's existing Chrome/Playwright tooling; no runtime dependency.
import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage();
  for (const [name, width] of [["hero/navqriti-orbit"], ["hero/navqriti-orbit-400", 400], ["hero/navqriti-orbit-800", 800], ["hero/navqriti-orbit-mobile"], ["hero/navqriti-orbit-mobile-1x", 168], ["hero/navqriti-orbit-mobile-small", 320], ["hero/navqriti-orbit-mobile-2x", 336], ["ai/orb-poster"], ["ai/orb-poster-mobile"]]) {
    const input = new URL(`../public/images/${name.replace(/-(small|1x|2x|400|800)$/, "")}.png`, import.meta.url);
    const original = await readFile(input);
    const encoded = await page.evaluate(async ({ data, width }) => {
      const image = new Image();
      image.src = data;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = Math.min(width || image.naturalWidth, image.naturalWidth);
      canvas.height = Math.round(image.naturalHeight * canvas.width / image.naturalWidth);
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/webp", 0.84).split(",")[1];
    }, { data: `data:image/png;base64,${original.toString("base64")}`, width });
    const result = Buffer.from(encoded, "base64");
    await writeFile(new URL(`../public/images/${name}.webp`, import.meta.url), result);
    console.log(`${name}: ${original.length} -> ${result.length} bytes`);
  }
} finally {
  await browser.close();
}
