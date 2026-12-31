import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import SloganEyebrow from '../components/common/SloganEyebrow';
import FestivalHighlights from '../components/festival/FestivalHighlights';
import { useLanguage } from '../hooks/useLanguage';
import { upcoming } from '../data/festivalData';
import { brochure } from '../data/brochureData';
import FadeIn from '../components/animations/FadeIn';
import SpecialDays from '../components/festival/SpecialDays';
export default function Festivals() {
  const { t, lang } = useLanguage();
  const f = upcoming(1)[0];
  return (<><Helmet><title>{t('festivals.title')} · {t('common.templeName')}</title><meta name="description" content={t('festivals.intro')} /></Helmet>
    <section className="page-head ph ph-festivals"><SloganEyebrow /><h1>{t('festivals.title')}</h1><p>{t('festivals.intro')}</p></section>
    <section className="fx-next">
      <FadeIn className="fx-next-in">
        <div><span className="kicker">{t('festivals.next')}</span><h2>{f.name[lang]}</h2><p className="fx-next-month">{t('festivals.calendar')}: {f.kollam[lang]}</p><p>{f.desc[lang]}</p>
          <Link className="btn btn-red" to="/offerings">{t('offerings.viewAll')}</Link></div>
        <img src={f.image} alt={f.name[lang]} style={{ objectPosition: f.pos }} />
      </FadeIn>
    </section>
    <FestivalHighlights />
    <SpecialDays />
    <section className="fx-culture"><FadeIn className="fx-culture-in">
      <h2>{t('festivals.cultureTitle')}</h2><p>{t('festivals.cultureBody')}</p>
      <div className="fx-acts">{brochure[lang].events.slice(1, 3).map(([when, name, text], i) => (
        <article key={name}><span className="fx-note" aria-hidden="true">{i ? '✦' : '♫'}</span><time>{when}</time><h3>{name}</h3><p>{text}</p></article>))}</div>
    </FadeIn></section></>);
}