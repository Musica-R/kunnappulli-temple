import { Link } from 'react-router-dom';
import { CalendarDays, Star, Sun } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { festivalData } from '../../data/festivalData';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import FadeIn from '../animations/FadeIn';
import '../../styles/pages/specialDays.css';

const monthly = [
  {
    Icon: Sun,
    name: { en: 'Muppettu Njayar', ml: 'മുപ്പെട്ട് ഞായർ' },
    when: { en: 'First Sunday of the month', ml: 'മാസത്തിലെ ആദ്യ ഞായർ' },
    text: { en: 'Special offerings are held on this day.', ml: 'ഈ ദിവസം വിശേഷ വഴിപാടുകൾ നടക്കുന്നു.' },
  },
  {
    Icon: Star,
    name: { en: 'The Goddess’s Birthday', ml: 'ഭഗവതിയുടെ നാൾ' },
    when: { en: 'Chithira star day', ml: 'ചിത്തിര നക്ഷത്രം' },
    text: { en: 'Celebrated with prasada oottu.', ml: 'പ്രസാദഊട്ടോടെ ആഘോഷിക്കുന്നു.' },
  },
];

export default function SpecialDays() {
  const { t, lang } = useLanguage();
  return (
    <>
      <section className="sd">
        <div className="sd-in">
          <h2>{t('festivals.scheduleTitle')}</h2>
          <StaggerContainer as="ol" className="sd-grid">
            {festivalData.map((x) => (
              <StaggerItem as="li" key={x.id}>
                <div className="sd-img">
                  <img src={x.image} alt={x.name[lang]} style={{ objectPosition: x.pos }} loading="lazy" />
                  <span><CalendarDays size={15} aria-hidden="true" /> {x.kollam[lang]}</span>
                </div>
                <div className="sd-body"><h3>{x.name[lang]}</h3><p>{x.desc[lang]}</p></div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="em">
        <FadeIn className="em-in">
          <h2>{t('festivals.recurTitle')}</h2>
          <div className="em-grid">
            {monthly.map(({ Icon, name, when, text }) => (
              <article key={name.en}>
                <span className="em-icon"><Icon size={28} aria-hidden="true" /></span>
                <div><small>{when[lang]}</small><h3>{name[lang]}</h3><p>{text[lang]}</p></div>
              </article>
            ))}
          </div>
          <Link className="btn btn-silver" to="/offerings">{t('offerings.viewAll')}</Link>
        </FadeIn>
      </section>
    </>
  );
}