import { Link } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { brochure } from '../../data/brochureData';
export default function FestivalHighlights({ compact }) {
  const { lang } = useLanguage();
  const c = brochure[lang];
  return (
    <section className="fh">
      <div className="fh-in">
        <h2>{c.title}</h2>
        <p>{c.intro}</p>
        <ol className="fh-events">{c.events.map(([date, name, text]) => <li key={name}><time>{date}</time><h3>{name}</h3><p>{text}</p></li>)}</ol>
        {compact ? <Link className="btn btn-silver" to="/festivals">{c.more}</Link> : (<>
          <h3>{c.paraTitle}</h3><p>{c.paraNote}</p>
          <ul className="fh-rates">{c.rates.map(([name, use, price]) => <li key={name}><strong>{name}</strong><span>{use}</span><b>₹{price}</b></li>)}</ul>
          <h3>{c.trustTitle}</h3><p>{c.trust}</p><p className="fh-bank">{c.bank}</p>
        </>)}
      </div>
    </section>
  );
}
