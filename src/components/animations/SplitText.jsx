import { motion, useReducedMotion } from 'framer-motion';

// Word-by-word entrance for short headings.
// Do not split by character: it breaks Malayalam vowel signs and conjuncts.
export default function SplitText({ text, as = 'h2', className }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{text}</Plain>;
  }
  return (
    <Tag key={text} className={className} aria-label={text} initial="hidden" whileInView="show" viewport={{ once: true }} variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
      {text.split(' ').map((word, i) => (
        <span key={i} aria-hidden="true">
          {i > 0 && ' '}
          <motion.span style={{ display: 'inline-block' }} variants={{ hidden: { opacity: 0, y: '0.6em' }, show: { opacity: 1, y: 0 } }}>{word}</motion.span>
        </span>
      ))}
    </Tag>
  );
}