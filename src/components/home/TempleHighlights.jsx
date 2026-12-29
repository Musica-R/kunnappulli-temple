import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../hooks/useLanguage';
gsap.registerPlugin(ScrollTrigger);
const keys = ['hl1', 'hl2', 'hl3', 'hl4'];
// GSAP is used here for scrubbed storytelling (progress rail + headline drift). Lenis drives ScrollTrigger from MainLayout.
export default function TempleHighlights() {
  const { t } = useLanguage(); const root = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.hl-panel').forEach((p) => gsap.from(p.querySelector('.hl-word'), { xPercent: -10, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: p, start: 'top 85%', end: 'top 40%', scrub: true } }));
      gsap.to('.hl-fill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'bottom 70%', scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section className="band band-blue hl" ref={root}><div className="hl-rail" aria-hidden="true"><i className="hl-fill" /></div>
      {keys.map((k, i) => (<article key={k} className={'hl-panel' + (i % 2 ? ' alt' : '')}><h2 className="hl-word">{t('home.' + k)}</h2><p>{t('home.hlBody.' + k)}</p></article>))}
    </section>
  );
}
