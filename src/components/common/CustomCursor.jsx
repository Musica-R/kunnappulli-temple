import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
// Desktop-only ring. Native cursor stays visible; ring has pointer-events:none so it never blocks clicks or selection.
export default function CustomCursor() {
  const [on, setOn] = useState(false);
  const [hot, setHot] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 400, damping: 35 }), sy = useSpring(y, { stiffness: 400, damping: 35 });
  useEffect(() => {
    const ok = window.matchMedia('(hover:hover) and (pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!ok) return; setOn(true);
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); setHot(!!e.target.closest?.('a,button,[role=button],input,textarea')); };
    window.addEventListener('mousemove', move); return () => window.removeEventListener('mousemove', move);
  }, [x, y]);
  if (!on) return null;
  return <motion.div className={'cursor' + (hot ? ' hot' : '')} style={{ x: sx, y: sy }} aria-hidden="true" />;
}
