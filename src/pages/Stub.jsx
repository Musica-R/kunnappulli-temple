import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../hooks/useLanguage';
import FadeIn from '../components/animations/FadeIn';
export default function Stub({ k }) {
  const { t } = useLanguage();
  return (<><Helmet><title>{t(k + '.title')} · {t('common.templeName')}</title><meta name="description" content={t(k + '.intro')} /></Helmet>
    <section className="page-head"><h1>{t(k + '.title')}</h1></section>
    <section className="band band-silver"><FadeIn className="band-inner"><p>{t(k + '.intro')}</p><p className="muted">{t('common.placeholder')}</p></FadeIn></section></>);
}
