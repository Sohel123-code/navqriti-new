import { ArrowUpRight } from 'lucide-react';
import TextHoverEffects from '../ui/TextHoverEffects';

const firstLine = 'Creating';
const secondLine = 'what’s next.';

export default function HeroText() {
  return <div className="hero-copy">
    <h1 className="hero-typewriter" aria-label={`${firstLine} ${secondLine}`}
      style={{ '--hero-length': firstLine.length + secondLine.length }}>
      <span className="hero-line"><TextHoverEffects text={firstLine} typingOffset={0} /></span>
      <span className="hero-line last-line"><TextHoverEffects text={secondLine} typingOffset={firstLine.length} /></span>
    </h1>
    <p className="hero-description">AI and quantum solutions for institutions and businesses.</p>
    <div className="hero-actions"><a className="text-link" href="/research-technology">Explore research &amp; technology <ArrowUpRight size={16} /></a></div>
  </div>;
}
