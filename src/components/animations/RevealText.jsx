import { motion, useReducedMotion } from 'framer-motion';
import { stagger, rise } from '../../utils/animationVariants';
// Word-by-word title entrance. Respects prefers-reduced-motion.
export default function RevealText({ text, as: Tag = 'h1', className }) {
  const reduce = useReducedMotion();
  const Comp = motion[Tag];
  return (
    <Comp className={className} variants={stagger} initial={reduce ? 'show' : 'hidden'} animate="show" aria-label={text}>
      {text.split(' ').map((w, i) => (
        <motion.span key={i} variants={reduce ? {} : rise} style={{ display: 'inline-block', marginRight: '0.28em' }} aria-hidden="true">{w}</motion.span>
      ))}
    </Comp>
  );
}
