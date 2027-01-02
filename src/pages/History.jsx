import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import SloganEyebrow from '../components/common/SloganEyebrow';
import { useLanguage } from '../hooks/useLanguage';
import { historySections } from '../data/historyData';
import TrustAbout from '../components/home/TrustAbout';
import FadeIn from '../components/animations/FadeIn';
import placeImg from '../assets/images/history/temple-hero.webp';
import legendImg from '../assets/images/history/legend.jpg';
import growthImg from '../assets/images/history/growth.jpg';
import kodungallurImg from '../assets/images/history/kodungallur.jpg';
import kummatiImg from '../assets/images/history/kummati.jpg';
import sistersImg from '../assets/images/history/sisters.jpg';
import prathishtaImg from '../assets/images/history/prathishta.jpg';
import subImg from '../assets/images/history/sub.jpg';
import adminImg from '../assets/images/history/admin.jpg';

// One image per chapter; odd chapters show it on the left, even chapters on the right.
const images = {
  place: placeImg,
  legend: legendImg,
  growth: growthImg,
  kodungallur: kodungallurImg,
  kummati: kummatiImg,
  sisters: sistersImg,
  prathishta: prathishtaImg,
  sub: subImg,
  admin: adminImg,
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