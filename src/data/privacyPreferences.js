export const consentKey = "navqriti:privacy:v1";
export const motionKey = "navqriti:motion:v1";
const defaults = { functional: false, analytics: false, marketing: false };
export function readPrivacyPreferences() {
  try { const saved = JSON.parse(localStorage.getItem(consentKey)); return { ...defaults, functional: saved?.functional === true }; }
  catch { return { ...defaults }; }
}
export function savePrivacyPreferences(functional) {
  try {
    localStorage.setItem(consentKey, JSON.stringify({ ...defaults, functional: Boolean(functional), updated: new Date().toISOString(), version: 1 }));
    if (!functional) localStorage.removeItem(motionKey);
    return true;
  } catch { return false; }
}
export function readMotionPreference() {
  if (!readPrivacyPreferences().functional) return null;
  try { const value = localStorage.getItem(motionKey); return value === "true" ? true : value === "false" ? false : null; }
  catch { return null; }
}
export function saveMotionPreference(value) {
  if (!readPrivacyPreferences().functional) return;
  try { localStorage.setItem(motionKey, String(value)); } catch { /* Session-only motion still works when storage is blocked. */ }
}
