import ScrollRevealText from "../components/ui/ScrollRevealText";
import { ArrowUpRight } from "lucide-react";
import { contactEmail } from "../data/contact";
import "../module-page.css";

export default function ModulePage({ route }) {
  const isLegal = route?.kind === "legal";
  const cookies = route?.path === "/cookie-preferences";
  return <main className="module-page" id="main">
    <div className="module-page-inner" data-reveal>
      <p className="module-page-eyebrow">NAVQRITI / {isLegal ? "INFORMATION" : route ? "WHAT’S NEXT" : "404"}</p>
      <h1><ScrollRevealText>{route?.title ?? "Page not found"}</ScrollRevealText></h1>
      {cookies ? <>
        <p><ScrollRevealText>No optional analytics or advertising cookies are currently enabled by this website. There are no optional preferences to change.</ScrollRevealText></p>
        <p><ScrollRevealText>You can manage site storage in your browser settings.</ScrollRevealText></p>
      </> : isLegal ? <>
        <span className="module-page-status">Pending publication</span>
        <p><ScrollRevealText>Our {route.title.toLowerCase()} is not published yet. For questions, contact our team at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</ScrollRevealText></p>
      </> : route ? <>
        <span className="module-page-status">Coming soon</span>
        <p><ScrollRevealText>We’re preparing this section. In the meantime, explore the available information below or <a href="/contact">contact our team</a>.</ScrollRevealText></p>
      </> : <p><ScrollRevealText>This address doesn’t match an available page. Explore NavQriti from the homepage.</ScrollRevealText></p>}
      <nav className="module-page-links" aria-label="Related pages">
        {(route?.related ?? [["Home", "/"]]).map(([label, href]) => <a key={href} href={href}>{label}<ArrowUpRight size={18} aria-hidden="true" /></a>)}
      </nav>
    </div>
  </main>;
}
