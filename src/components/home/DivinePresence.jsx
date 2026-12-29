import { Link } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import ParallaxImage from '../animations/ParallaxImage';
import SlideReveal from '../animations/SlideReveal';
import ImageReveal from '../animations/ImageReveal';
import SplitText from '../animations/SplitText';
import SloganEyebrow from '../common/SloganEyebrow';
import deity from '../../assets/images/deity-presence.jpg';
export default function DivinePresence() {
  const { t } = useLanguage();
  return (
    <section id="presence" className="divine">
      <div className="divine-inner">
        <ImageReveal className="divine-frame"><ParallaxImage src={deity} alt={t('home.presenceTitle')} /></ImageReveal>
        <SlideReveal from="right" className="divine-text">
          <SloganEyebrow className="divine-slogan" />
          <SplitText text={t('home.presenceTitle')} className="divine-title" />
          <p>{t('home.presenceBody')}</p>
          <Link className="btn btn-silver" to="/offerings">{t('offerings.viewAll')}</Link>
        </SlideReveal>
      </div>
    </section>
  );
}
