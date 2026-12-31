import SloganEyebrow from '../components/common/SloganEyebrow';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../hooks/useLanguage';
import { generalOfferings, subDeityOfferings, specialOfferings } from '../data/offeringsData';
import { templeData as d } from '../data/templeData';
import FadeIn from '../components/animations/FadeIn';
import DevoteeLists from '../components/offerings/DevoteeLists';
const Row = ({ n, name, price, t }) => (
  <li>{n && <span className="no">{n}</span>}<span className="nm">{name}</span><span className="dots" aria-hidden="true" /><span className="pr">{price ? '₹' + price.toLocaleString('en-IN') : price === undefined ? '' : t('offerings.priceVaries')}</span></li>
);
export default function Offerings() {
  const { t, lang } = useLanguage();
  return (<><Helmet><title>{t('offerings.title')} · {t('common.templeName')}</title><meta name="description" content={t('offerings.intro')} /></Helmet>
    <section className="page-head ph ph-offerings"><SloganEyebrow /><h1>{t('offerings.title')}</h1><p>{t('offerings.intro')}</p></section>
    <section className="band band-silver"><div className="band-wide"><FadeIn><h2>{t('offerings.generalTitle')}</h2>
      <ol className="price-list">{generalOfferings.map((o) => <Row key={o.n} n={o.n} name={o[lang]} price={o.price} t={t} />)}</ol></FadeIn></div></section>
    <section className="band band-blue"><div className="band-wide"><FadeIn><h2>{t('offerings.subTitle')}</h2>
      <div className="deity-cards">{subDeityOfferings.map((g) => <article key={g.title.en} className="deity-card"><h3>{g.title[lang]}</h3><ul className="price-list one">{g.items.map((o) => <Row key={o.en} name={o[lang]} price={o.price} t={t} />)}</ul></article>)}</div></FadeIn></div></section>
    <section className="band band-silver"><div className="band-wide"><FadeIn><h2>{t('offerings.specialTitle')}</h2><p>{t('offerings.specialIntro')} <a href={'tel:' + d.phone.replace(/\s/g, '')}>{d.phone}</a></p>
      <div className="deity-cards">{specialOfferings.map((g) => <article key={g.title.en} className="deity-card"><h3>{g.title[lang]}</h3><ul className="plain">{g.items.map((o) => <li key={o.en}>{o[lang]}</li>)}</ul></article>)}</div></FadeIn></div></section>
    <DevoteeLists />
    <section className="band band-blue"><div className="band-inner"><FadeIn><h2>{t('offerings.notesTitle')}</h2>
      <ul className="notes"><li>{t('offerings.note1')}</li><li>{t('offerings.note2')}</li><li>{lang === 'ml' ? 'ദർശന സമയം: രാവിലെ 5.30 – 10.30, വൈകിട്ട് 5.30 – 7.30' : 'Darshan: 5:30 – 10:30 AM and 5:30 – 7:30 PM'}</li></ul>
      <h3 className="side-h">{t('offerings.bookTitle')}</h3>
      <dl className="bank"><div><dt>{t('offerings.bank')}</dt><dd>{d.bank.name}</dd></div><div><dt>{t('offerings.account')}</dt><dd>{d.bank.account}</dd></div><div><dt>{t('offerings.ifsc')}</dt><dd>{d.bank.ifsc}</dd></div><div><dt>{t('contact.emailLabel')}</dt><dd><a href={'mailto:' + d.email}>{d.email}</a></dd></div></dl>
      <p className="muted">{t('offerings.officer')}</p></FadeIn></div></section></>);
}