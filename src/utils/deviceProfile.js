// Single source of truth for progressive enhancement decisions.
// Every decorative effect is optional; content, navigation and controls never
// depend on anything in this file.

const FALLBACK = {
  tier: "high",
  webgl: true,
  saveData: false,
  slowNetwork: false,
  lowEnd: false,
  mobile: false,
  reducedMotion: false,
};

let profile = null;
let webglSupport;

// One throwaway context tells us whether WebGL exists at all. Losing it right
// away hands the GPU slot back instead of leaving a hidden canvas alive.
function detectWebGL() {
  if (typeof document === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!context) return false;
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function getDeviceProfile() {
  if (typeof window === "undefined") return FALLBACK;
  if (profile) return profile;
  const connection =
    navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const effectiveType = connection?.effectiveType || "4g";
  const saveData = Boolean(connection?.saveData);
  // 2G never gets a compile-and-upload GPU scene; 3G only a very light one.
  const verySlow = saveData || effectiveType === "slow-2g" || effectiveType === "2g";
  const slowNetwork = verySlow || effectiveType === "3g";
  const memory = navigator.deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  const lowEnd = memory <= 4 || cores <= 4;
  // Do not allocate a GPU context in the render/startup path. Capability is
  // checked once, at idle, only when an eligible desktop scene is about to load.
  const webgl = webglSupport ?? true;

  let tier = "high";
  if (!webgl || saveData || effectiveType === "slow-2g") tier = "none";
  else if (lowEnd || verySlow || effectiveType === "3g") tier = "low";

  profile = {
    tier,
    webgl,
    saveData,
    slowNetwork,
    lowEnd,
    // Independent of orientation and of an attached mouse or trackpad.
    mobile: navigator.userAgentData?.mobile === true ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
  return profile;
}

export function ensureWebGL() {
  if (webglSupport === undefined) {
    webglSupport = detectWebGL();
    const current = getDeviceProfile();
    current.webgl = webglSupport;
    if (!webglSupport) current.tier = "none";
    applyDeviceAttributes();
  }
  return webglSupport;
}

// Renderer budgets shared by every scene, so a weak device never receives the
// full-quality composition even if a component forgets to check the profile.
export function getSceneBudget() {
  const { tier } = getDeviceProfile();
  if (tier === "none")
    return { tier, dpr: 1, antialias: false, detail: 0, environment: false, maxFps: 0, segments: 8 };
  if (tier === "low")
    return { tier, dpr: 1, antialias: false, detail: 0.45, environment: false, maxFps: 30, segments: 16 };
  return { tier, dpr: 1.6, antialias: true, detail: 1, environment: true, maxFps: 60, segments: 40 };
}

// Attributes let CSS render the lightweight fallbacks without React mounting
// anything first, so there is no flash of an empty GPU layer.
export function applyDeviceAttributes(root = document.documentElement) {
  const current = getDeviceProfile();
  root.dataset.webgl = current.webgl ? "true" : "none";
  root.dataset.quality = current.tier;
  root.toggleAttribute("data-mobile-device", current.mobile);
  root.toggleAttribute("data-save-data", current.saveData);
  root.toggleAttribute("data-low-end", current.lowEnd);
  root.toggleAttribute("data-slow-network", current.slowNetwork);
}
