import { useLanguage } from '../../hooks/useLanguage';
export default function ImageOrPlaceholder({ item, large }) {
  const { t } = useLanguage();
  const alt = t('gallery.captions.' + item.id);
  if (item.src) return <img src={item.src} alt={alt} loading="lazy" decoding="async" />;
  return <div className={'img-ph' + (large ? ' large' : '')} role="img" aria-label={alt}><span aria-hidden="true" className="deepam-s" /><small>{t('gallery.imagePending')}</small></div>;
}
