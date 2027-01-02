import SloganEyebrow from '../components/common/SloganEyebrow';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../hooks/useLanguage';
import { generalOfferings, subDeityOfferings, specialOfferings } from '../data/offeringsData';
import { templeData as d } from '../data/templeData';
import FadeIn from '../components/animations/FadeIn';
import DevoteeLists from '../components/offerings/DevoteeLists';

export default function Offerings() {
  const { t, lang } = useLanguage();
  const price = (p) => (p == null ? t('offerings.priceVaries') : '₹' + p.toLocaleString('en-IN'));

  return (
    <>
      <Helmet><title>{t('offerings.title')} · {t('common.templeName')}</title><meta name="description" content={t('offerings.intro')} /></Helmet>
      <section className="page-head ph ph-offerings"><SloganEyebrow /><h1>{t('offerings.title')}</h1><p>{t('offerings.intro')}</p></section>

      <section className="band band-silver"><div className="band-wide"><FadeIn>
        <h2>{t('offerings.generalTitle')}</h2>
        <ol className="price-list">
          {generalOfferings.map((o) => (
            <li key={o.n}>
              <span className="no">{o.n}</span>
              <span className="nm">{o[lang]}</span>
              <span className="dots" aria-hidden="true" />
              <span className="pr">{price(o.price)}</span>
            </li>
          ))}
        </ol>
      </FadeIn></div></section>

      <section className="of-sec of-dark">
        <FadeIn className="of-wrap">
          <h2>{t('offerings.subTitle')}</h2>
          <div className="of-shrines">
            {subDeityOfferings.map((g) => (
              <article key={g.title.en} className="of-shrine">
                <h3>{g.title[lang]}</h3>
                <ul>{g.items.map((o) => <li key={o.en}><span>{o[lang]}</span><b>{price(o.price)}</b></li>)}</ul>
              </article>
            ))}
          </div>
        </FadeIn>
      </section>

      <section className="of-sec">
        <FadeIn className="of-wrap">
          <h2>{t('offerings.specialTitle')}</h2>
          <p className="of-lead">{t('offerings.specialIntro')} <a href={'tel:' + d.phone.replace(/\s/g, '')}>{d.phone}</a></p>
          <div className="of-special">
            {specialOfferings.map((g) => (
              <article key={g.title.en}>
                <h3>{g.title[lang]}</h3>
                <ul>{g.items.map((o) => <li key={o.en}>{o[lang]}</li>)}</ul>
              </article>
            ))}
          </div>
        </FadeIn>
      </section>

      <DevoteeLists />

      <section className="of-sec of-dark">
        <FadeIn className="of-wrap of-info">
          <div>
            <h2>{t('offerings.notesTitle')}</h2>
            <ul className="of-notes">
              <li>{t('offerings.note1')}</li>
              <li>{t('offerings.note2')}</li>
              <li>{lang === 'ml' ? 'ദർശന സമയം: രാവിലെ 5.30 – 10.30, വൈകിട്ട് 5.30 – 7.30' : 'Darshan: 5:30 – 10:30 AM and 5:30 – 7:30 PM'}</li>
            </ul>
          </div>
          <div className="of-bank">
            <h3>{t('offerings.bookTitle')}</h3>
            <dl>
              <div><dt>{t('offerings.bank')}</dt><dd>{d.bank.name}</dd></div>
              <div><dt>{t('offerings.account')}</dt><dd>{d.bank.account}</dd></div>
              <div><dt>{t('offerings.ifsc')}</dt><dd>{d.bank.ifsc}</dd></div>
              <div><dt>{t('contact.emailLabel')}</dt><dd><a href={'mailto:' + d.email}>{d.email}</a></dd></div>
            </dl>
            <p>{t('offerings.officer')}</p>
          </div>
        </FadeIn>
      </section>
    </>
  );
}