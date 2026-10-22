import ScrollRevealText from "../components/ui/ScrollRevealText";
import { products, audiences, accessNote } from "../data/offerings";
import { OfferingHero, OfferingIcon, Reveal, SectionTitle, ProgramCard, OfferingClose } from "../components/offerings/OfferingPrimitives";
import DiscoveryWormhole from "../components/offerings/DiscoveryWormhole";
import { ArrowUpRight } from "lucide-react";
import "../offerings.css";

export default function Products({ motionEnabled, toggleMotion }) {
  return <main id="main" className="off-page off-products" data-motion={motionEnabled}>
    <OfferingHero label="PRODUCTS" title={<>Discover potential.<br /><span>Build capability.</span></>} description="Products that connect technology discovery, practical learning and applied innovation." motionEnabled={motionEnabled} toggleMotion={toggleMotion} />
    <section className="off-wrap off-section" aria-labelledby="products-featured-title"><Reveal motionEnabled={motionEnabled}><SectionTitle number="01" eyebrow="FEATURED PATHWAYS" title={<span id="products-featured-title">A starting point.<br />A way forward.</span>} /></Reveal><div className="off-featured-grid">{products.slice(0, 2).map((item, index) => <Reveal motionEnabled={motionEnabled} as="article" key={item.id} className="off-featured" order={index}><div className={`off-product-art off-product-art--${item.id}`} aria-hidden="true">{item.id === "compass" ? <><i /><i /><i /><OfferingIcon name="compass" size={108} /><span>AI · QUANTUM · ROBOTICS</span></> : <><i /><i /><i /><OfferingIcon name="route" size={90} /><span>LEARN → BUILD → APPLY</span></>}</div><div className="off-featured-copy"><p className="off-eyebrow">{item.audience}</p><h3><ScrollRevealText>{item.title}</ScrollRevealText></h3><p><ScrollRevealText>{item.description}</ScrollRevealText></p><a href={item.href} className="off-text-link">{item.short}<ArrowUpRight size={18} /></a></div></Reveal>)}</div></section>
    <section className="off-wrap off-section" aria-labelledby="products-ai-title"><Reveal motionEnabled={motionEnabled}><SectionTitle number="02" eyebrow="AI IN PRACTICE" title={<span id="products-ai-title">Explore. Understand. Make.</span>} /></Reveal><div className="off-program-grid">{products.slice(2).map((item, index) => <ProgramCard key={item.id} item={item} index={index} motionEnabled={motionEnabled} />)}</div><p className="off-note">{accessNote}</p></section>
    <DiscoveryWormhole motionEnabled={motionEnabled} />
    <section className="off-wrap off-section" aria-labelledby="products-audiences-title"><Reveal motionEnabled={motionEnabled}><SectionTitle number="03" eyebrow="WHO WE WORK WITH" title={<span id="products-audiences-title">Built around people.</span>} /></Reveal><div className="off-audiences">{audiences.map(([title, description], index) => <Reveal as="article" motionEnabled={motionEnabled} key={title} order={index % 3}><span className="off-eyebrow">0{index + 1}</span><h3><ScrollRevealText>{title}</ScrollRevealText></h3><p><ScrollRevealText>{description}</ScrollRevealText></p></Reveal>)}</div></section>
    <OfferingClose motionEnabled={motionEnabled} />
  </main>;
}
