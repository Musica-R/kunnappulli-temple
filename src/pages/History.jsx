import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import SloganEyebrow from '../components/common/SloganEyebrow';
import Ornament from '../components/common/Ornament';
import { useLanguage } from '../hooks/useLanguage';
import { historySections, historyTimeline } from '../data/historyData';
import FadeIn from '../components/animations/FadeIn';
import ImageReveal from '../components/animations/ImageReveal';
// Each story gets its own composition, so the page reads like a documentary rather than a repeated template.
const layout = {
  place: { kind: 'cinema', img: '/images/temple-hero.webp', pos: '30% 55%' },
  legend: { kind: 'split', img: '/images/hero-pillar-left.webp', pillar: true },
  kummati: { kind: 'split flip', img: '/images/main-deity.webp', pos: 'center 15%' },
  prathishta: { kind: 'statement', year: '1983' },
  sub: { kind: 'pillars' },
  admin: { kind: 'note' },
};
export default function History() {
  const { t, lang } = useLanguage();
  const reduce = useReducedMotion();
  const head = (s, i) => <><span className="hx-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h2>{s.title[lang]}</h2></>;
  const section = (s, i) => {
    const L = layout[s.id] || { kind: 'note' };
    if (L.kind === 'cinema') return (
      <section key={s.id} className="hx-cinema" style={{ backgroundImage: `linear-gradient(rgba(40,6,2,.55),rgba(40,6,2,.75)),url(${L.img})`, backgroundPosition: L.pos }}>
        <FadeIn className="hx-panel">{head(s, i)}<p>{s.body[lang]}</p></FadeIn></section>);
    if (L.kind.startsWith('split')) return (
      <section key={s.id} className={'hx-split ' + (L.kind.includes('flip') ? 'flip' : '')}>
        <ImageReveal className={'hx-img' + (L.pillar ? ' pillar' : '')}><img src={L.img} alt={s.title[lang]} loading="lazy" style={{ objectPosition: L.pos }} /></ImageReveal>
        <FadeIn className="hx-copy">{head(s, i)}<p className="dropcap">{s.body[lang]}</p></FadeIn></section>);
    if (L.kind === 'statement') return (
      <section key={s.id} className="hx-statement"><span className="hx-year" aria-hidden="true">{L.year}</span><FadeIn className="hx-copy">{head(s, i)}<p>{s.body[lang]}</p></FadeIn></section>);
    if (L.kind === 'pillars') return (
      <section key={s.id} className="hx-pillars"><img src="/images/hero-pillar-left.webp" alt="" loading="lazy" /><FadeIn className="hx-copy">{head(s, i)}<p>{s.body[lang]}</p></FadeIn><img src="/images/hero-pillar-right.webp" alt="" loading="lazy" /></section>);
    return <section key={s.id} className="hx-note"><FadeIn className="hx-copy">{head(s, i)}<p>{s.body[lang]}</p></FadeIn></section>;
  };
  return (<><Helmet><title>{t('history.title')} · {t('common.templeName')}</title><meta name="description" content={t('history.intro')} /></Helmet>
    <section className="page-head ph ph-history"><SloganEyebrow /><h1>{t('history.title')}</h1><p>{t('history.intro')}</p></section>
    {historySections.map((s, i) => <div key={s.id}>{section(s, i)}{i < historySections.length - 1 && <Ornament />}</div>)}
    <section className="hx-timeline"><h2>{t('history.timelineTitle')}</h2>
      <ol className="hx-time"><motion.span className="hx-line" aria-hidden="true" initial={reduce ? false : { scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />
        {historyTimeline.map((e, i) => (
          <motion.li key={e.year} initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7 }}>
            <b>{e.year}</b><strong>{e.title[lang]}</strong><p>{e.body[lang]}</p></motion.li>))}</ol></section>
    <section className="hx-close"><SloganEyebrow /><h2>{t('home.closingTitle')}</h2><p>{t('home.closingBody')}</p>
      <div className="hero-cta"><Link className="btn btn-silver" to="/festivals">{t('navigation.festivals')}</Link><Link className="btn btn-ghost" to="/contact">{t('navigation.contact')}</Link></div></section></>);
}
