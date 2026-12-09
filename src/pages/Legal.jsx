import ScrollRevealText from "../components/ui/ScrollRevealText";
import { legalContent, legalDates } from "../data/legalContent";
import { contactEmail } from "../data/contact";
import CookiePreferences from "../components/forms/CookiePreferences";
import "../legal.css";

const pages = { "/privacy-policy": ["Privacy Policy", "privacy"], "/terms": ["Terms of Use", "terms"], "/cookie-preferences": ["Cookie Preferences", "cookies"] };
export default function Legal({ pathname }) {
  const [title, key] = pages[pathname];
  const sections = legalContent[key];
  const link = index => `${key}-section-${index + 1}`;
  return <main id="main" className="legal-page"><div className="legal-wrap"><header className="legal-heading"><p className="legal-eyebrow">NAVQRITI / LEGAL</p><h1><ScrollRevealText>{title}</ScrollRevealText></h1><p>Research. Technology. Innovation. Impact.</p><div className="legal-dates"><span>Effective: {legalDates.effective}</span><span>Last updated: {legalDates.updated}</span></div></header>{key === "cookies" && <CookiePreferences />}<div className="legal-body">{key === "privacy" && <div className="legal-current-site"><h2><ScrollRevealText>On this website</ScrollRevealText></h2><p>The contact form prepares an email in your email application; it does not send or store an enquiry on this website. No optional analytics or advertising integrations are enabled. You control optional preference storage in <a href="/cookie-preferences">Cookie Preferences</a>.</p></div>}{sections.map((section, index) => <section id={link(index)} key={section.title}><h2><ScrollRevealText><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</ScrollRevealText></h2>{section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}{key === "privacy" && section.title === "Cookies and Similar Technologies" && <a href="/cookie-preferences">Manage cookie preferences →</a>}{key === "terms" && section.title === "Privacy" && <a href="/privacy-policy">Read the Privacy Policy →</a>}</section>)}<section className="legal-contact"><h2><ScrollRevealText>Questions or requests?</ScrollRevealText></h2><p>For privacy concerns, rights requests or questions about these terms, contact NavQriti at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p><nav aria-label="Related policies">{Object.entries(pages).map(([href, [label]]) => <a key={href} href={href} aria-current={pathname === href ? "page" : undefined}><span className="nav-page-label">{label}</span></a>)}</nav></section></div></div></main>;
}
