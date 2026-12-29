import { motion, useReducedMotion } from 'framer-motion';
import { rise } from '../../utils/animationVariants';
export default function FadeIn({ children, className }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} variants={reduce ? {} : rise} initial={reduce ? false : 'hidden'} whileInView="show" viewport={{ once: true, margin: '-80px' }}>{children}</motion.div>;
}
