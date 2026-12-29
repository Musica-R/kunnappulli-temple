import { useLanguage } from '../../hooks/useLanguage';
import FadeIn from '../animations/FadeIn';
export default function TempleIntroduction() {
  const { t } = useLanguage();
  return <section id="intro" className="band band-blue"><FadeIn className="band-inner"><h2>{t('home.introTitle')}</h2><p>{t('home.introBody')}</p></FadeIn></section>;
}
