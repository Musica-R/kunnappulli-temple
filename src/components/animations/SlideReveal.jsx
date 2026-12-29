import { motion, useReducedMotion } from 'framer-motion';
export default function SlideReveal({ children, from = 'left', className }) {
  const r = useReducedMotion();
  return <motion.div className={className} initial={r ? false : { opacity: 0, x: from === 'left' ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8 }}>{children}</motion.div>;
}
