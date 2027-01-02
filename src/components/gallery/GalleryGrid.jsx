import { useMemo, useState } from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import { galleryCategories, galleryItems } from '../../data/galleryData';
import GalleryLightbox from './GalleryLightbox';
import ImageOrPlaceholder from './ImageOrPlaceholder';
const PAGE_SIZE = 10;

export default function GalleryGrid() {
  const { t, lang } = useLanguage();
  const tr = (en, ml) => (lang === 'ml' ? ml : en);
  const [cat, setCat] = useState('all');
  const [index, setIndex] = useState(null);
  const [count, setCount] = useState(PAGE_SIZE);
  const items = useMemo(() => galleryItems.filter((i) => cat === 'all' || i.category === cat), [cat]);
  const visible = items.slice(0, count);
  const remaining = items.length - visible.length;
  const pickCategory = (c) => { setCat(c); setCount(PAGE_SIZE); };
  return (
    <>
      <nav className="gal-filter-bar" aria-label={t('gallery.title')}><div className="gal-filters" role="group">
        {galleryCategories.map((c) => <button key={c} type="button" aria-pressed={cat === c} className={cat === c ? 'on' : ''} onClick={() => pickCategory(c)}>{t('gallery.cats.' + c)}</button>)}
      </div></nav>
      <div className="gal-exhibition-head"><div><span className="gal-kicker">{tr('Exhibition I · Asymmetrical bento', 'പ്രദർശനം 1')}</span><h2>{tr('The Temple in Every Detail', 'ക്ഷേത്രം വിശദമായി')}</h2><p>{tr('Discover the beauty, architecture and sacred surroundings of our temple.', 'ക്ഷേത്രത്തിന്റെ ഭംഗിയും വാസ്തുവിദ്യയും പരിസരവും കാണാം.')}</p></div><small>{tr('Select any photograph to view full screen', 'വലുതായി കാണാൻ ചിത്രം തിരഞ്ഞെടുക്കുക')}</small></div>
      <LayoutGroup>
        <motion.ul layout className="gal-grid">
          {visible.map((it, n) => (
            <motion.li layout key={it.id} className={'gal-item s' + (n % 3)}>
              <button type="button" aria-label={t('gallery.lb.open') + ': ' + t('gallery.captions.' + it.id)} onClick={() => setIndex(n)}>
                <ImageOrPlaceholder item={it} />{it.video && <span className="play" aria-hidden="true">▶</span>}
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </LayoutGroup>
      {items.length > PAGE_SIZE && (
        <div className="gal-more">
          <p aria-live="polite">{tr(`Showing ${visible.length} of ${items.length}`, `${items.length}-ൽ ${visible.length} എണ്ണം`)}</p>
          {remaining > 0
            ? <button type="button" className="btn btn-red" onClick={() => setCount((c) => c + PAGE_SIZE)}>{tr('View more', 'കൂടുതൽ കാണുക')}</button>
            : <button type="button" className="btn btn-red" onClick={() => setCount(PAGE_SIZE)}>{tr('Show less', 'കുറച്ച് കാണിക്കുക')}</button>}
        </div>
      )}
      <GalleryLightbox items={visible} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </>
  );
}
