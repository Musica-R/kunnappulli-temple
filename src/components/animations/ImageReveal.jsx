import { motion, useReducedMotion } from 'framer-motion';
export default function ImageReveal({ children, className }) {
  const r = useReducedMotion();
  return <motion.div className={className} style={{ overflow: 'hidden' }} initial={r ? false : { clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
