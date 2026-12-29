import { Helmet } from 'react-helmet-async';
import FestivalHighlights from '../components/festival/FestivalHighlights';
import { useLanguage } from '../hooks/useLanguage';
import QuickInfo from '../components/home/QuickInfo';
import Hero from '../components/home/Hero';
import TempleIntro from '../components/home/TempleIntro';
import DivinePresence from '../components/home/DivinePresence';
import HeritageHighlights from '../components/home/HeritageHighlights';
import DevotionalClosing from '../components/home/DevotionalClosing';
import OlaiChuvadi from '../components/home/OlaiChuvadi';
import HomeOfferings from '../components/home/HomeOfferings';
import FestivalPreview from '../components/home/FestivalPreview';
import GalleryPreview from '../components/home/GalleryPreview';
export default function Home() {
  const { t } = useLanguage();
  return (
    <>
      <Helmet><title>{t('common.templeName')}</title><meta name="description" content={t('home.heroText')} /><meta property="og:title" content={t('common.templeName')} /><meta property="og:description" content={t('home.heroText')} /><meta property="og:type" content="website" /></Helmet>
      <Hero /><QuickInfo /><TempleIntro /><DivinePresence /><HeritageHighlights /><HomeOfferings /><OlaiChuvadi /><FestivalPreview /><FestivalHighlights compact /><GalleryPreview />
      <DevotionalClosing />
    </>
  );
}
