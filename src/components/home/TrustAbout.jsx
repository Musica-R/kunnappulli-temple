import { useLanguage } from '../../hooks/useLanguage';
import { trust } from '../../data/trustData';
import FadeIn from '../animations/FadeIn';
import '../../styles/pages/trust.css';
import trust1 from "../../assets/images/bh1.jpeg"

export default function TrustAbout() {
  const { lang } = useLanguage();
  const c = trust[lang];
  return (
    <section id="trust" className="band band-silver">
      <div className="band-wide"><FadeIn>
        <img className="trust-banner" src={trust1} alt={c.title} loading="lazy" />
        <h2>{c.title}</h2><p className="muted">{c.reg}</p><p>{c.intro}</p>
        <div className="deity-cards">{c.cards.map(([h, p]) => <article key={h} className="deity-card"><h3>{h}</h3><p>{p}</p></article>)}</div>
        <p>{c.thanks}</p><p><strong>{c.bank}</strong></p>
        <a className="btn btn-red" href="https://olappamannabhaghavathycharitabletrust.com" target="_blank" rel="noopener noreferrer">{lang === 'ml' ? 'ട്രസ്റ്റ് വെബ്സൈറ്റ് സന്ദർശിക്കുക' : 'Visit the Trust website'}</a>
      </FadeIn></div>
    </section>
  );
}