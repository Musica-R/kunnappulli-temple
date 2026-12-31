import { Link } from 'react-router-dom';
import { ArrowUpRight, Flame, Flower2, Soup, Sparkles } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { generalOfferings } from '../../data/offeringsData';
import FadeIn from '../animations/FadeIn';
import '../../styles/pages/homeOfferings.css';

const featured = [
  ['Pushpanjali', Flower2],
  ['Niramala', Sparkles],
  ['Palpayasam (milk payasam)', Soup],
  ['Trikala Pooja', Flame],
];

export default function HomeOfferings() {
  const { t, lang } = useLanguage();
  const items = featured
    .map(([name, Icon]) => ({ ...generalOfferings.find((o) => o.en === name), Icon }))
    .filter((o) => o.en);

  return (
    <section className="hof" aria-labelledby="hof-title">
      <div className="hof-in">
        <FadeIn className="hof-head">
          <span className="hof-kicker">{t('offerings.generalTitle')}</span>
          <h2 id="hof-title">{t('offerings.title')}</h2>
          <p>{t('offerings.intro')}</p>
        </FadeIn>
        <ul className="hof-grid">
          {items.map(({ en, ml, price, Icon }) => (
            <li className="hof-card" key={en}>
              <span className="hof-icon"><Icon size={26} aria-hidden="true" /></span>
              <h3>{lang === 'ml' ? ml : en}</h3>
              <p className="hof-price">{price == null ? t('offerings.priceVaries') : '₹' + price.toLocaleString('en-IN')}</p>
            </li>
          ))}
        </ul>
        <div className="hof-cta">
          <Link className="btn btn-red" to="/offerings">{t('offerings.viewAll')} <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}