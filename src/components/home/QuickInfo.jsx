import { Link } from 'react-router-dom';
import { Phone, MapPin, HandHeart } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { templeData as d } from '../../data/templeData';
export default function QuickInfo() {
  const { t, lang } = useLanguage();
  return (
    <section className="quick" aria-label={t('contact.title')}>
      <a href={'tel:' + d.phone.replace(/\s/g, '')}><Phone aria-hidden="true" /><span><small>{t('contact.phoneLabel')}</small><b>{d.landline} · {d.phone}</b></span></a>
      <a href={d.mapsUrl} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /><span><small>{t('contact.addressLabel')}</small><b>{d.address[lang]}</b></span></a>
      <Link to="/offerings"><HandHeart aria-hidden="true" /><span><small>{t('navigation.offerings')}</small><b>{t('offerings.viewAll')}</b></span></Link>
    </section>
  );
}
