import { Link } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { upcoming, formatDate } from '../../data/festivalData';
import FadeIn from '../animations/FadeIn';
export default function FestivalPreview() {
  const { t, lang } = useLanguage();
  return (
    <section className="band band-blue">
      <FadeIn className="band-wide"><h2>{t('home.festivalsTitle')}</h2><p>{t('festivals.intro')}</p>
        <ul className="fest-row">{upcoming(3).map((f) => <li key={f.id}><img src={f.image} alt="" loading="lazy" style={{ objectPosition: f.pos }} /><strong>{f.name[lang]}</strong><small>{formatDate(f.date, lang)}</small></li>)}</ul>
        <Link className="btn btn-red" to="/festivals">{t('festivals.more')}</Link>
      </FadeIn>
    </section>
  );
}
