import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { historySections } from '../../data/historyData';
// Palm-leaf manuscript: turn each leaf upward from its bottom edge.
export default function OlaiChuvadi() {
  const { t, lang } = useLanguage();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const n = historySections.length;
  const go = (d) => { setDir(d); setI((x) => (x + d + n) % n); };
  const jump = (k) => { setDir(k > i ? 1 : -1); setI(k); };
  const s = historySections[i];
  const v = reduce ? { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } }
    : { enter: (d) => ({ opacity: 0.35, rotateX: d > 0 ? 88 : -88 }), center: { opacity: 1, rotateX: 0 }, exit: (d) => ({ opacity: 0.35, rotateX: d > 0 ? -88 : 88 }) };
  return (
    <div className="torn-shadow"><div className="torn-rim">
      <section id="olai" className="olai" aria-labelledby="olai-h">
        <div className="olai-split olai-solo">
          <div className="olai-text">
        <header className="olai-head"><h2 id="olai-h">{t('olai.title')}</h2><p>{t('olai.subtitle')}</p></header>
        <div className="olai-stage" tabIndex={0} role="group" aria-roledescription="carousel" aria-label={t('olai.title')}
          onKeyDown={(e) => { if (e.key === 'ArrowUp') { e.preventDefault(); go(1); } if (e.key === 'ArrowDown') { e.preventDefault(); go(-1); } }}>
          <div className="olai-book">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.article key={s.id} className="leaf" custom={dir} variants={v} initial="enter" animate="center" exit="exit" transition={{ duration: 0.45 }}
                drag={reduce ? false : 'y'} dragConstraints={{ top: 0, bottom: 0 }} dragElastic={0.25} aria-live="polite"
                onDragEnd={(_, info) => { if (info.offset.y < -70) go(1); else if (info.offset.y > 70) go(-1); }}>
                <span className="leaf-tie leaf-tie-left" aria-hidden="true" />
                <span className="leaf-tie leaf-tie-right" aria-hidden="true" />
                <span className="leaf-no">{t('olai.leaf')} {i + 1}</span><h3>{s.title[lang]}</h3><p>{s.body[lang].split('\n\n')[0]}</p>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
        <div className="olai-foot">
          <button type="button" className="olai-btn" aria-label={t('olai.prev')} onClick={() => go(-1)}><ArrowDown /></button>
          <span className="olai-count" aria-live="polite">{t('olai.leaf')} {i + 1} / {n}</span>
          <button type="button" className="olai-btn" aria-label={t('olai.next')} onClick={() => go(1)}><ArrowUp /></button>
          <div className="olai-dots">{historySections.map((x, k) => <button key={x.id} type="button" aria-label={`${t('olai.goto')} ${k + 1}`} aria-current={k === i} onClick={() => jump(k)}><i /></button>)}</div>
        </div>
          <p className="olai-more"><Link className="btn btn-ghost" to="/history">{t('olai.cta')}</Link></p>
          </div>
        </div>
      </section>
    </div></div>
  );
}