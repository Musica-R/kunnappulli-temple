import { Link } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { galleryItems } from '../../data/galleryData';
import ImageOrPlaceholder from '../gallery/ImageOrPlaceholder';
import ImageReveal from '../animations/ImageReveal';
import FadeIn from '../animations/FadeIn';
// Mosaic preview: one large feature image with supporting images of different proportions.
export default function GalleryPreview() {
  const { t } = useLanguage();
  return (
    <section className="gmos-sec">
      <FadeIn className="gmos-head"><h2>{t('gallery.title')}</h2><p>{t('gallery.intro')}</p></FadeIn>
      <div className="gmos">
        {galleryItems.slice(0, 5).map((it, i) => (
          <ImageReveal key={it.id} className={'gmos-i g' + i}><Link to="/gallery"><ImageOrPlaceholder item={it} /><span className="cap">{t('gallery.captions.' + it.id)}</span></Link></ImageReveal>
        ))}
      </div>
      <p className="gmos-cta"><Link className="btn btn-red" to="/gallery">{t('gallery.viewAll')}</Link></p>
    </section>
  );
}
