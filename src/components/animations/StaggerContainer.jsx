import { motion, useReducedMotion } from 'framer-motion';
import { stagger, rise } from '../../utils/animationVariants';
export function StaggerContainer({ children, className, as = 'div' }) {
  const r = useReducedMotion(); const C = motion[as];
  return <C className={className} variants={stagger} initial={r ? 'show' : 'hidden'} whileInView="show" viewport={{ once: true }}>{children}</C>;
}
export function StaggerItem({ children, className, as = 'div' }) { const C = motion[as]; return <C className={className} variants={rise}>{children}</C>; }
export default StaggerContainer;
