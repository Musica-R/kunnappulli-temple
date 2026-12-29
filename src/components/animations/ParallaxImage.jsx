import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
export default function ParallaxImage({ src, alt, className }) {
  const ref = useRef(null); const r = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  return (
    <div ref={ref} className={'parallax ' + (className || '')} role="img" aria-label={alt}>
      <motion.div className="parallax-inner" style={{ y: r ? 0 : y, backgroundImage: src ? `url(${src})` : undefined }}>{!src && <span className="deepam-s" aria-hidden="true" />}</motion.div>
    </div>
  );
}
