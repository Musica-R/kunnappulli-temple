import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { galleryItems } from '../data/galleryData';
import ImageOrPlaceholder from '../components/gallery/ImageOrPlaceholder';
import GalleryGrid from '../components/gallery/GalleryGrid';
import { templeData } from '../data/templeData';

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
  const chapters = [
    { image: '/images/temple-hero.webp', title: tr('Sacred Architecture', 'ക്ഷേത്ര വാസ്തുവിദ്യ'), note: tr('The temple’s built spaces, details and surroundings.', 'ക്ഷേത്ര നിർമ്മിതികളും പരിസരവും.') },
    { image: '/images/main-deity.webp', title: tr('Devotional Moments', 'ഭക്തിനിമിഷങ്ങൾ'), note: tr('A closer look at the sacred presence at the heart of worship.', 'ആരാധനയുടെ കേന്ദ്രമായ ദേവീസാന്നിധ്യം.') },
    { image: galleryItems.find((item) => item.id === 'p64').src, title: tr('Living Traditions', 'ജീവിക്കുന്ന പാരമ്പര്യം'), note: tr('Objects and customs that carry devotional memory forward.', 'ഭക്തിസ്മരണ നിലനിർത്തുന്ന ആചാരങ്ങൾ.') },
  ];
  return (<><Helmet><title>{t('gallery.title')} · {t('common.templeName')}</title><meta name="description" content={t('gallery.intro')} /></Helmet>
    <section className="gal-intro"><div className="gal-intro-inner"><div className="gal-intro-copy"><span className="gal-kicker">{tr('Our visual journey', 'ദൃശ്യയാത്ര')}</span><h1>{tr('Glimpses of Divine Heritage', 'ദിവ്യ പൈതൃകത്തിന്റെ കാഴ്ചകൾ')}</h1><p>{tr('Explore the sacred spaces, devotional moments and traditions of our temple.', 'നമ്മുടെ ക്ഷേത്രത്തിലെ പുണ്യസ്ഥലങ്ങളും പാരമ്പര്യങ്ങളും കാണാം.')}</p><span className="gal-curated"><i /> {tr('Three curated exhibitions', 'മൂന്ന് പ്രദർശനങ്ങൾ')} <i /></span></div><div className="gal-intro-image"><img src={templeData.heroImage} alt={t('common.templeName')} /></div></div></section>
    <section className="gal-collection"><GalleryGrid /></section>
    <FestivalJourney t={t} tr={tr} />
    <section className="gal-monograph"><div className="gal-monograph-inner"><header className="gal-section-head"><span className="gal-kicker">{tr('Exhibition III · Heritage monograph', 'പ്രദർശനം 3')}</span><h2>{tr('Stories Preserved Through Time', 'കാലം കാത്ത കഥകൾ')}</h2><p>{tr('Explore the visual details, devotional spaces and traditions represented in the gallery.', 'ചിത്രശാലയിലെ ദൃശ്യങ്ങളും പാരമ്പര്യങ്ങളും അടുത്തറിയാം.')}</p></header>
      <div className="gal-chapters">{chapters.map((chapter, index) => <article className={'gal-chapter c' + index} key={chapter.title}><img src={chapter.image} alt={chapter.title} loading="lazy" /><div><span className="gal-kicker">{tr('Chapter', 'അധ്യായം')} {String(index + 1).padStart(2, '0')}</span><h3>{chapter.title}</h3><p>{chapter.note}</p></div></article>)}</div>
    </div></section>
    <section className="gal-preserve"><div className="gal-preserve-inner"><div><span className="gal-kicker">{tr('Sacred continuity', 'പുണ്യ തുടർച്ച')}</span><h2>{tr('A Heritage Worth Preserving', 'കാത്തുസൂക്ഷിക്കേണ്ട പൈതൃകം')}</h2><p>{tr('Every photograph offers a glimpse of the temple and its devotional life.', 'ഓരോ ചിത്രവും ക്ഷേത്രജീവിതത്തിന്റെ ഒരു നേർക്കാഴ്ചയാണ്.')}</p><Link to="/contact">{tr('Contact the temple office', 'ക്ഷേത്ര ഓഫീസുമായി ബന്ധപ്പെടുക')} <ArrowUpRight size={17} /></Link></div><img src={templeData.heroImage} alt={t('common.templeName')} loading="lazy" /></div></section>
  </>);
}
