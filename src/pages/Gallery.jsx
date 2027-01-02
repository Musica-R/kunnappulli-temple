import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import SloganEyebrow from '../components/common/SloganEyebrow';
import { useLanguage } from '../hooks/useLanguage';
import { galleryItems } from '../data/galleryData';
import ImageOrPlaceholder from '../components/gallery/ImageOrPlaceholder';
import GalleryGrid from '../components/gallery/GalleryGrid';
import StoriesPreserved from '../components/gallery/StoriesPreserved';
import { templeData } from '../data/templeData';
import tem from "../assets/images/tem1.webp"

function FestivalJourney({ t, tr }) {
  const [active, setActive] = useState(0);
  const slides = galleryItems.filter((item) => item.category === 'events');
  const current = slides[active % slides.length];
  const next = slides[(active + 1) % slides.length];
  const move = (direction) => setActive((index) => (index + direction + slides.length) % slides.length);
  return (
    <section className="gal-journey">
      <div className="gal-journey-inner">
        <div className="gal-section-head gal-journey-head">
          <div><span className="gal-kicker">{tr('Exhibition II · Cinematic journey', 'പ്രദർശനം 2')}</span><h2>{tr('Moments That Stay Forever', 'മായാത്ത നിമിഷങ്ങൾ')}</h2><p>{tr('Visits, gatherings and honours from the temple collection.', 'ക്ഷേത്ര ശേഖരത്തിൽ നിന്നുള്ള സന്ദർശനങ്ങളും കൂട്ടായ്മകളും ആദരങ്ങളും.')}</p></div>
          <div className="gal-carousel-controls"><span>{String(active + 1).padStart(2, '0')} <i>/</i> {String(slides.length).padStart(2, '0')}</span><button type="button" onClick={() => move(-1)} aria-label={t('gallery.lb.prev')}><ArrowLeft /></button><button type="button" onClick={() => move(1)} aria-label={t('gallery.lb.next')}><ArrowRight /></button></div>
        </div>
        <div className="gal-journey-track" key={current.id}><article className="gal-journey-slide"><ImageOrPlaceholder item={current} /><div className="gal-slide-caption"><span className="gal-kicker">{t('gallery.cats.' + current.category)}</span><h3>{t('gallery.captions.' + current.id)}</h3></div></article><article className="gal-journey-side"><ImageOrPlaceholder item={next} /><div><span className="gal-kicker">{t('gallery.cats.' + next.category)}</span><h3>{t('gallery.captions.' + next.id)}</h3></div></article></div>
      </div>
    </section>
  );
}

export default function Gallery() {
  const { t, lang } = useLanguage();
  const tr = (en, ml) => (lang === 'ml' ? ml : en);
  return (<><Helmet><title>{t('gallery.title')} · {t('common.templeName')}</title><meta name="description" content={t('gallery.intro')} /></Helmet>
    <section className="page-head ph ph-gallery"><SloganEyebrow /><h1>{t('gallery.title')}</h1><p>{tr('Explore the sacred spaces, devotional moments and traditions of our temple.', 'നമ്മുടെ ക്ഷേത്രത്തിലെ പുണ്യസ്ഥലങ്ങളും പാരമ്പര്യങ്ങളും കാണാം.')}</p></section>
    <section className="gal-collection"><GalleryGrid /></section>
    {/* <FestivalJourney t={t} tr={tr} /> */}
    <StoriesPreserved />
    <section className="gal-preserve">
      <div className="gal-preserve-inner"><div><span className="gal-kicker">{tr('Sacred continuity', 'പുണ്യ തുടർച്ച')}</span>
        <h2>{tr('A Heritage Worth Preserving', 'കാത്തുസൂക്ഷിക്കേണ്ട പൈതൃകം')}</h2>
        <p>{tr('Every photograph offers a glimpse of the temple and its devotional life.', 'ഓരോ ചിത്രവും ക്ഷേത്രജീവിതത്തിന്റെ ഒരു നേർക്കാഴ്ചയാണ്.')}</p><Link to="/contact">{tr('Contact the temple office', 'ക്ഷേത്ര ഓഫീസുമായി ബന്ധപ്പെടുക')} <ArrowUpRight size={17} /></Link></div>
        <img src={tem} alt={t('common.templeName')} loading="lazy" /></div></section>
  </>);
}