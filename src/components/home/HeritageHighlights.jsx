import { useLanguage } from '../../hooks/useLanguage';
import ImageReveal from '../animations/ImageReveal';
import FadeIn from '../animations/FadeIn';
const items = [
  { k: 'hl1', img: '/images/temple-hero.webp', pos: '12% 55%' },
  { k: 'hl2', img: '/images/hero-pillar-left.webp', pillar: true },
  { k: 'hl3', img: '/images/main-deity.webp', pos: 'center 14%' },
  { k: 'hl4', img: '/images/temple-hero.webp', pos: '88% 60%' },
];
// Asymmetric editorial storytelling: architecture, stone pillars, deity, surroundings.
export default function HeritageHighlights() {
  const { t } = useLanguage();
  return (
    <section className="hh">
      <FadeIn className="hh-head"><span className="kicker">{t('common.location')}</span><h2>{t('home.highlightsTitle')}</h2></FadeIn>
      <div className="hh-grid">
        {items.map((it, i) => (
          <article key={it.k} className={'hh-item n' + i + (it.pillar ? ' pillar' : '')}>
            <ImageReveal className="hh-img"><img src={it.img} alt={t('home.' + it.k)} loading="lazy" style={{ objectPosition: it.pos }} /></ImageReveal>
            <FadeIn className="hh-text"><span className="hh-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{t('home.' + it.k)}</h3><p>{t('home.hlBody.' + it.k)}</p></FadeIn>
          </article>
        ))}
      </div>
    </section>
  );
}
