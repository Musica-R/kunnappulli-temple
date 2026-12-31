import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import SloganEyebrow from '../components/common/SloganEyebrow';
import { useLanguage } from '../hooks/useLanguage';
import { historySections } from '../data/historyData';
import TrustAbout from '../components/home/TrustAbout';
import FadeIn from '../components/animations/FadeIn';
import grove from '../assets/images/4.jpg';
import committee from '../assets/images/2.jpg';

import his1 from "../assets/images/h2.png";
import his2 from "../assets/images/god.webp";
import his3 from "../assets/images/g5.jpg";
import his4 from "../assets/images/g4.webp";
import his5 from "../assets/images/h2.jpg";
import his6 from "../assets/images/h3.png";

// One image per chapter; odd chapters show it on the left, even chapters on the right.
const images = {
  place: '/images/temple-hero.webp',
  legend: his1,
  growth: grove,
  kodungallur: his2,
  kummati: his3,
  sisters: his4,
  prathishta: his5,
  sub: his6,
  admin: committee,
};
const tones = ['gold', 'ivory', 'silver'];
export default function History() {
  const { t, lang } = useLanguage();
  return (<><Helmet><title>{t('history.title')} · {t('common.templeName')}</title><meta name="description" content={t('history.intro')} /></Helmet>
    <section className="page-head ph ph-history"><SloganEyebrow /><h1>{t('history.title')}</h1><p>{t('history.intro')}</p></section>
    {historySections.map((c, i) => (
      <section key={c.id} className={'hc hc-' + tones[i % 3]}>
        <FadeIn className={'hc-in' + (i % 2 ? ' flip' : '')}>
          <img className={'hc-img' + (c.id === 'legend' || c.id === 'sub' ? ' contain' : '')} src={images[c.id]} alt={c.title[lang]} />
          <div>
            <header className="hc-head"><span className="hc-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h2>{c.title[lang]}</h2></header>
            <p className="hc-body">{c.body[lang]}</p>
          </div>
        </FadeIn>
      </section>))}
    <section className="hx-close"><SloganEyebrow /><h2>{t('home.closingTitle')}</h2><p>{t('home.closingBody')}</p>
      <div className="hero-cta"><Link className="btn btn-silver" to="/festivals">{t('navigation.festivals')}</Link><Link className="btn btn-ghost" to="/contact">{t('navigation.contact')}</Link></div></section>
    <TrustAbout /></>);
}