import { Link } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { templeData } from '../../data/templeData';
import FadeIn from '../animations/FadeIn';
import SloganEyebrow from '../common/SloganEyebrow';
export default function DevotionalClosing() {
  const { t } = useLanguage();
  return (
    <section className="closing-hero" style={{ backgroundImage: `linear-gradient(rgba(94,15,6,.8),rgba(40,6,2,.92)),url(${templeData.heroImage})` }}>
      <FadeIn className="closing-inner"><SloganEyebrow /><h2>{t('home.closingTitle')}</h2><p>{t('home.closingBody')}</p>
        <div className="hero-cta"><Link className="btn btn-silver" to="/contact">{t('navigation.contact')}</Link><Link className="btn btn-ghost" to="/offerings">{t('offerings.viewAll')}</Link></div></FadeIn>
    </section>
  );
}
