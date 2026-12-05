import { ArrowDown } from 'lucide-react';
import TextHoverEffects from '../ui/TextHoverEffects';
export default function HeroText() {
  return <div className="hero-copy">
    <h1><span className="hero-line"><TextHoverEffects text="Creating" /></span><span className="hero-line last-line"><TextHoverEffects text="what’s next." /></span></h1>
    <p className="hero-description">AI and quantum solutions for institutions and businesses.</p>
    <div className="hero-actions"><a className="text-link" href="#frontiers">Discover AI &amp; Quantum <ArrowDown size={16} /></a></div>
  </div>;
}
