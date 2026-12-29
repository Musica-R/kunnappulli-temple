import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import SloganEyebrow from '../components/common/SloganEyebrow';
import FestivalHighlights from '../components/festival/FestivalHighlights';
import { useLanguage } from '../hooks/useLanguage';
import { festivalData, formatDate, upcoming } from '../data/festivalData';
import { galleryItems } from '../data/galleryData';
import ImageOrPlaceholder from '../components/gallery/ImageOrPlaceholder';
import FadeIn from '../components/animations/FadeIn';
import ImageReveal from '../components/animations/ImageReveal';
import { StaggerContainer, StaggerItem } from '../components/animations/StaggerContainer';
const parts = (iso, lang) => { const d = new Date(iso + 'T00:00:00'); const loc = lang === 'ml' ? 'ml-IN' : 'en-IN'; return { day: d.getDate(), mon: d.toLocaleDateString(loc, { month: 'short' }) }; };
export default function Festivals() {
  const { t, lang } = useLanguage();
  const f = upcoming(1)[0]; const p = parts(f.date, lang);
  return (<><Helmet><title>{t('festivals.title')} · {t('common.templeName')}</title><meta name="description" content={t('festivals.intro')} /></Helmet>
    <section className="page-head ph ph-festivals"><SloganEyebrow /><h1>{t('festivals.title')}</h1><p>{t('festivals.intro')}</p></section>
    <section className="fx-feature" style={{ backgroundImage: `linear-gradient(90deg,rgba(40,6,2,.92),rgba(94,15,6,.55)),url(${f.image})`, backgroundPosition: f.pos }}>
      <FadeIn className="fx-feature-in"><span className="kicker">{t('festivals.next')}</span>
        <div className="fx-big" aria-hidden="true"><b>{p.day}</b><span>{p.mon}</span></div>
        <h2>{f.name[lang]}</h2><p className="fx-date">{formatDate(f.date, lang)}</p><p className="fx-kollam">{t('festivals.calendar')}: {f.kollam[lang]}</p><p>{f.desc[lang]}</p>
        <Link className="btn btn-silver" to="/offerings">{t('offerings.viewAll')}</Link></FadeIn>
    </section>
    <FestivalHighlights />
    <section className="fx-cal"><h2>{t('festivals.scheduleTitle')}</h2>
      <StaggerContainer as="ol" className="fx-rail">{festivalData.map((x) => { const q = parts(x.date, lang); return (
        <StaggerItem as="li" key={x.id}><span className="fx-date-b" aria-hidden="true"><b>{q.day}</b>{q.mon}</span><div><h3>{x.name[lang]}</h3><p className="fx-date">{formatDate(x.date, lang)}</p><p className="muted small">{t('festivals.calendar')}: {x.kollam[lang]}</p><p>{x.desc[lang]}</p></div></StaggerItem>); })}</StaggerContainer></section>
    <section className="fx-monthly"><FadeIn className="band-inner"><h2>{t('festivals.recurTitle')}</h2><p>{t('festivals.recurBody')}</p><Link className="btn btn-red" to="/offerings">{t('offerings.viewAll')}</Link></FadeIn></section>
    <section className="fx-photos"><h2>{t('festivals.pastTitle')}</h2>
      <div className="fx-strip">{galleryItems.slice(0, 3).map((it, i) => <ImageReveal key={it.id} className={'fx-ph p' + i}><Link to="/gallery"><ImageOrPlaceholder item={it} /></Link></ImageReveal>)}</div>
      <p><Link className="btn btn-red" to="/gallery">{t('festivals.pastLink')}</Link></p></section>
    <section className="band band-blue"><FadeIn className="band-inner"><h2>{t('festivals.cultureTitle')}</h2><p>{t('festivals.cultureBody')}</p></FadeIn></section></>);
}
