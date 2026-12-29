import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import { slogans } from '../../data/sloganData';
// Rotating invocation band shown above the footer on every page. Pauses on hover/focus; no auto-rotation with reduced motion.
export default function SloganBand() {
  const { t, lang } = useLanguage();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % slogans.length), 7000);
    return () => clearInterval(id);
  }, [reduce, paused]);
  const s = slogans[i];
  return (
    <section className="slogan-band" aria-label={t('slogan.label')} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <span className="deepam-s" aria-hidden="true" />
      <AnimatePresence mode="wait">
        <motion.blockquote key={s.id} className="sb" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5 }} aria-live="off">
          {lang === 'ml' && <p className="sb-ml" lang="ml">{s.lines.map((l) => <span key={l}>{l}</span>)}</p>}
          {lang === 'en' && <p className="sb-tr">{s.translit.map((l) => <span key={l}>{l}</span>)}</p>}
          <p className="sb-mean">{s.meaning[lang]}</p>
        </motion.blockquote>
      </AnimatePresence>
      <div className="olai-dots">{slogans.map((x, k) => <button key={x.id} type="button" aria-label={`${t('slogan.goto')} ${k + 1}`} aria-current={k === i} onClick={() => setI(k)}><i /></button>)}</div>
    </section>
  );
}
