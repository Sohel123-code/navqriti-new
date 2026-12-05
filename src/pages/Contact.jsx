import ScrollRevealText from "../components/ui/ScrollRevealText";
import { useEffect, useSyncExternalStore } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { contactEmail } from "../data/contact";
import { enquiryTypes } from "../data/organisation";
import "../contact.css";

const descriptions = ["Questions about NavQriti and our work.", "Scientific questions, research support and joint investigations.", "Discuss a product, platform or demonstration request.", "Programmes, innovation initiatives and collaboration proposals."];
const currentEnquiry = () => new URLSearchParams(window.location.search).get("enquiry");
const defaultEnquiry = () => null;
const subscribeToHistory = notify => {
  window.addEventListener("popstate", notify);
  return () => window.removeEventListener("popstate", notify);
};
export default function Contact({ onContact }) {
  useEffect(() => { document.title = "NavQriti — Contact"; }, []);
  const requested = useSyncExternalStore(subscribeToHistory, currentEnquiry, defaultEnquiry);
  return <main id="main" className="partnership-page contact-page"><div className="partnership-wrap">
    <section className="partnership-intro" aria-labelledby="contact-page-title"><div data-reveal><p className="partnership-kicker">NAVQRITI / CONTACT</p><h1 id="contact-page-title"><ScrollRevealText>A conversation.<br /><span>A new possibility.</span></ScrollRevealText></h1><p><ScrollRevealText>Connect with us about research, technology, learning or collaboration.</ScrollRevealText></p>{enquiryTypes.includes(requested) && <button className="contact-requested-enquiry" onClick={() => onContact(requested)}>Prepare {requested.toLowerCase()} enquiry <ArrowUpRight size={17} /></button>}</div><div className="partnership-orbit" aria-hidden="true"><i /><i /><i /><span /></div></section>
    <section id="contact-enquiries" className="contact-enquiry-section" aria-labelledby="contact-enquiries-title"><h2 id="contact-enquiries-title" className="partnership-kicker" data-reveal><ScrollRevealText>01 / HOW CAN WE HELP?</ScrollRevealText></h2><div className="contact-enquiry-grid">{enquiryTypes.map((type, index) => <article key={type} data-reveal><span className="partnership-kicker">0{index + 1}</span><h3><ScrollRevealText>{type}</ScrollRevealText></h3><p><ScrollRevealText>{descriptions[index]}</ScrollRevealText></p><button onClick={() => onContact(type)}>Prepare enquiry <ArrowUpRight size={17} /></button></article>)}</div></section>
    <section id="partnership-contact" className="partnership-contact" aria-labelledby="contact-direct-title"><div data-reveal><p className="partnership-kicker">02 / REACH US DIRECTLY</p><h2 id="contact-direct-title"><ScrollRevealText>Let’s connect.</ScrollRevealText></h2><a className="contact-direct-email" href={`mailto:${contactEmail}`}><Mail size={19} />{contactEmail}</a></div><div className="partnership-contact-action" data-reveal><p><ScrollRevealText>The enquiry form prepares a draft in your email application. Review and send it when you are ready.</ScrollRevealText></p><p><ScrollRevealText>Share a non-confidential outline first. Read our <a href="/privacy-policy">Privacy Policy</a> and <a href="/terms">Terms of Use</a>.</ScrollRevealText></p></div></section>
  </div></main>;
}
