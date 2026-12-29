import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock, Navigation, Landmark } from 'lucide-react';
import SloganEyebrow from '../components/common/SloganEyebrow';
import { useLanguage } from '../hooks/useLanguage';
import ContactForm from '../components/contact/ContactForm';
import FadeIn from '../components/animations/FadeIn';
import { StaggerContainer, StaggerItem } from '../components/animations/StaggerContainer';
import { templeData as d } from '../data/templeData';
const tel = (p) => 'tel:' + p.replace(/\s/g, '');
export default function Contact() {
  const { t, lang } = useLanguage();
  const tr = (en, ml) => (lang === 'ml' ? ml : en);
  const days = { Sunday: 'ഞായർ', Monday: 'തിങ്കൾ', Tuesday: 'ചൊവ്വ', Wednesday: 'ബുധൻ', Thursday: 'വ്യാഴം', Friday: 'വെള്ളി', Saturday: 'ശനി' };
  const today = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'Asia/Kolkata' }).format(new Date());
  const cards = [
    { Icon: MapPin, label: t('contact.addressLabel'), subtitle: t('common.templeName'), body: <>{d.address[lang]}</> },
    { Icon: Phone, label: t('contact.phoneLabel'), subtitle: t('contact.emailLabel'), body: <>{[d.landline, d.phone].map((p) => <a key={p} href={tel(p)}>{p}</a>)}<a href={'mailto:' + d.email}>{d.email}</a></> },
    { Icon: Clock, label: t('contact.hoursLabel'), body: <><ul className="cx-hours-list">{d.hoursByDay.map(({ day, hours }) => <li key={day} className={day === today ? 'is-today' : ''} aria-current={day === today ? 'date' : undefined}><strong>{tr(day, days[day])}{day === today && <span className="cx-today-badge">{tr('Today', 'ഇന്ന്')}</span>}</strong><span>{tr(hours, 'രാവിലെ 5.30 – 10.30 · വൈകിട്ട് 5.30 – 7.30')}</span></li>)}</ul><span className="muted cx-hours-note">{tr(d.hoursNote, 'വിശേഷ ദിവസങ്ങളിൽ നട അടയ്ക്കുന്ന സമയം മാറിയേക്കാം.')}</span></> },
  ];
  return (<><Helmet><title>{t('contact.title')} · {t('common.templeName')}</title><meta name="description" content={t('contact.intro')} /></Helmet>
    <section className="page-head ph ph-contact"><SloganEyebrow /><h1>{t('contact.title')}</h1><p>{t('contact.intro')}</p></section>
    <section className="cx-details"><div className="cx-section-head"><h2>{tr('Temple Office &amp; Darshan Details', 'ക്ഷേത്ര ഓഫീസും ദർശന വിവരങ്ങളും')}</h2><p>{tr('Essential address, communication channels, and daily sanctuary timings for visiting devotees.', 'ഭക്തർക്കുള്ള വിലാസം, ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ, ദർശന സമയം.')}</p></div>
      <StaggerContainer className="cx-grid">{cards.map(({ Icon, label, subtitle, body }) => (
        <StaggerItem key={label} className="cx-card"><div className="cx-card-head"><span className="cx-icon"><Icon aria-hidden="true" /></span><div><h3>{label}</h3><p>{subtitle}</p></div></div><div className="cx-card-body">{body}</div>{label === t('contact.addressLabel') && <a className="cx-directions" href={d.mapsUrl} target="_blank" rel="noreferrer">{t('contact.directions')} <Navigation size={16} /></a>}</StaggerItem>))}</StaggerContainer>
    </section>
    <section className="cx-main">
      <FadeIn className="cx-form"><h2>{tr('Send Us an Enquiry', 'അന്വേഷണം അയക്കുക')}</h2><p>{t('contact.intro')}</p><ContactForm /></FadeIn>
      <aside className="cx-map-panel"><h2>{t('contact.mapTitle')}</h2><p>{tr('Plan your visit with sanctuary directions and nearby landmarks.', 'വഴി മനസ്സിലാക്കി ദർശനം ആസൂത്രണം ചെയ്യുക.')}</p><div className="cx-map"><iframe title={t('contact.mapTitle')} src={d.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div><div className="cx-map-address"><MapPin aria-hidden="true" /><div><strong>{t('common.templeName')}</strong><p>{d.address[lang]}</p></div></div><a className="btn btn-ghost cx-map-link" href={d.mapsUrl} target="_blank" rel="noreferrer">{t('contact.directions')}</a></aside>
    </section>
    <section className="cx-bank"><div className="cx-bank-heading"><span className="cx-bank-icon"><Landmark aria-hidden="true" /></span><div><h2>{t('offerings.bookTitle')}</h2><p>{t('offerings.officer')}</p></div></div><dl className="contact-bank-details"><div><dt>{t('offerings.bank')}</dt><dd>{d.bank.name}</dd></div><div><dt>{t('offerings.account')}</dt><dd>{d.bank.account}</dd></div><div><dt>{t('offerings.ifsc')}</dt><dd>{d.bank.ifsc}</dd></div></dl></section></>);
}
