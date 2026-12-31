import { Link } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { templeData } from '../../data/templeData';
import ImageReveal from '../animations/ImageReveal';
import FadeIn from '../animations/FadeIn';
import about from "../../assets/images/about.png"
// Editorial introduction: framed temple photograph beside the temple's story.
export default function TempleIntro() {
  const { t } = useLanguage();
  return (
    <section id="intro" className="intro-ed">
      <div className="intro-grid">
        <div className="intro-photo-wrap"><ImageReveal className="intro-photo"><img src={about} alt={t('common.templeName')} loading="lazy" /></ImageReveal></div>
        <FadeIn className="intro-copy"><span className="kicker">{t('common.location')}</span><h2>{t('home.introTitle')}</h2><p>{t('home.introBody')}</p><Link className="btn btn-red" to="/history">{t('home.readHistory')}</Link></FadeIn>
      </div>
    </section>
  );
}
