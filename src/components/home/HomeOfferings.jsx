import { Link } from 'react-router-dom';
import { ArrowUpRight, Flower2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { generalOfferings } from '../../data/offeringsData';

const featuredNames = ['Pushpanjali', 'Niramala', 'Palpayasam (milk payasam)', 'Trikala Pooja'];

export default function HomeOfferings() {
  const { t, lang } = useLanguage();
  const formatPrice = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  const offerings = featuredNames
    .map((name) => generalOfferings.find((offering) => offering.en === name))
    .filter(Boolean);

  return (
    <section className="home-offerings" aria-labelledby="home-offerings-title">
      <div className="home-offerings-inner">
        <header className="home-offerings-head">
          <span className="home-offerings-kicker"><Flower2 size={16} aria-hidden="true" />{t('offerings.generalTitle')}</span>
          <h2 id="home-offerings-title">{t('offerings.title')}</h2>
          <p>{t('offerings.intro')}</p>
        </header>

        <div className="home-offerings-grid">
          {offerings.map((offering, index) => (
            <article className="home-offering-card" key={offering.en}>
              <span className="home-offering-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{lang === 'ml' ? offering.ml : offering.en}</h3>
              <p className="home-offering-price">
                {offering.price == null ? t('offerings.priceVaries') : formatPrice.format(offering.price)}
              </p>
            </article>
          ))}
        </div>

        <div className="home-offerings-actions">
          <Link className="home-offerings-link" to="/offerings">{t('offerings.viewAll')}<ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
