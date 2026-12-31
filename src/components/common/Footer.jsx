import { Link } from 'react-router-dom';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { templeData as d } from '../../data/templeData';
const links = [['/', 'home'], ['/history', 'history'], ['/festivals', 'festivals'], ['/gallery', 'gallery'], ['/offerings', 'offerings'], ['/contact', 'contact']];
const socialMl = { Facebook: 'ഫേസ്ബുക്ക്', WhatsApp: 'വാട്സ്ആപ്പ്' };
export default function Footer() {
  const { t, lang } = useLanguage();
  const socials = Object.entries(d.socials || {});
  return (
    <footer className="site-footer">
      <div className="foot-grid">
        <div><h2 className="foot-brand">{t('common.templeName')}</h2><p>{t('footer.about')}</p></div>
        <nav aria-label={t('footer.quick')}><h3>{t('footer.quick')}</h3><ul>{links.map(([to, k]) => <li key={k}><Link to={to}>{t('navigation.' + k)}</Link></li>)}</ul></nav>
        <div><h3>{t('footer.visit')}</h3><ul className="foot-visit">
          <li><MapPin size={18} aria-hidden="true" />{d.address[lang]}</li>
          {d.hours && <li><Clock size={18} aria-hidden="true" />{t('contact.demoHours')}</li>}
          {[d.landline, d.phone].filter(Boolean).map((p) => <li key={p}><Phone size={18} aria-hidden="true" /><a href={'tel:' + p.replace(/\s/g, '')}>{p}</a></li>)}
          {d.email && <li><Mail size={18} aria-hidden="true" /><a href={'mailto:' + d.email}>{d.email}</a></li>}
        </ul></div>
        <div><h3>{t('footer.follow')}</h3>{socials.length ? <ul>{socials.map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noreferrer">{lang === 'ml' ? socialMl[n] || n : n}</a></li>)}</ul> : <p>{t('contact.socialTbc')}</p>}</div>
      </div>
      <div className="foot-bar">
        <small>© {t('common.templeName')}. {t('footer.rights')}</small>
        <small className="foot-credit">{lang === 'ml' ? 'രൂപകൽപ്പന:' : 'Designed & Developed by'} <a href="https://mpeoples.in" target="_blank" rel="noopener noreferrer">Mpeoples Business Solutions</a></small>
      </div>
    </footer>
  );
}