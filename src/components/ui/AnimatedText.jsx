import ScrollRevealText from './ScrollRevealText';
export default function AnimatedText({ text, as: Tag = 'h2', className = '', decorative = false }) {
  return <Tag className={'animated-text ' + className} aria-hidden={decorative || undefined}><ScrollRevealText>{text}</ScrollRevealText></Tag>;
}
