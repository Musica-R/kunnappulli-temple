import { motion, useReducedMotion } from 'framer-motion';
// Character-by-character entrance for short headings.
export default function SplitText({ text, as = 'h2', className }) {
  const r = useReducedMotion(); const C = motion[as];
  if (r) { const P = as; return <P className={className}>{text}</P>; }
  return (
    <C className={className} aria-label={text} initial="hidden" whileInView="show" viewport={{ once: true }} variants={{ show: { transition: { staggerChildren: 0.035 } } }}>
      {Array.from(text).map((c, i) => <motion.span key={i} aria-hidden="true" style={{ display: 'inline-block', whiteSpace: 'pre' }} variants={{ hidden: { opacity: 0, y: '0.6em' }, show: { opacity: 1, y: 0 } }}>{c}</motion.span>)}
    </C>
  );
}
