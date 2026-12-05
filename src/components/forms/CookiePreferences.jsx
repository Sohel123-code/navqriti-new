import { useState, useSyncExternalStore } from "react";
import { readPrivacyPreferences, savePrivacyPreferences } from "../../data/privacyPreferences";

const storedFunctional = () => readPrivacyPreferences().functional;
const defaultFunctional = () => false;
const subscribeToStorage = notify => {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
};

export default function CookiePreferences() {
  const savedFunctional = useSyncExternalStore(subscribeToStorage, storedFunctional, defaultFunctional);
  const [draft, setFunctional] = useState(null);
  const functional = draft ?? savedFunctional;
  const [message, setMessage] = useState("");
  const save = value => {
    setFunctional(value);
    const saved = savePrivacyPreferences(value);
    setMessage(saved ? value ? "Preferences saved. Your animation choice can now be remembered on this device." : "Non-essential storage declined. Any saved animation choice has been removed." : "Your browser blocked storage. Preferences could not be saved; optional storage remains unchanged. You can remove site data in browser settings.");
  };
  return <section className="cookie-controls" aria-labelledby="cookie-control-title"><div><p className="off-eyebrow">YOUR PRIVACY. YOUR CHOICE.</p><h2 id="cookie-control-title">Manage your preferences</h2><p>Only functional storage is offered on this site. Analytics and marketing remain off.</p></div><div className="cookie-category"><div><h3>Strictly necessary</h3><p>Remembers this privacy choice. Required for the preference centre to work.</p></div><span className="cookie-fixed-state">Always active</span></div><label className="cookie-category"><span><strong>Functional</strong><span className="cookie-description">Allow this site to remember your animation setting across visits.</span></span><input type="checkbox" checked={functional} onChange={event => { setFunctional(event.target.checked); setMessage(""); }} aria-label="Allow functional storage" /></label><div className="cookie-category"><div><h3>Analytics & performance</h3><p>No analytics provider is enabled.</p></div><span className="cookie-fixed-state">Not used</span></div><div className="cookie-category"><div><h3>Marketing & third parties</h3><p>No advertising trackers or third-party embeds are enabled.</p></div><span className="cookie-fixed-state">Not used</span></div><div className="cookie-actions"><button onClick={() => save(true)}>Accept all offered categories</button><button onClick={() => save(false)}>Reject non-essential</button><button onClick={() => save(functional)}>Save preferences</button></div><p className="cookie-feedback" role="status">{message || "You can change or withdraw your choices here at any time."}</p></section>;
}
