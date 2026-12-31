import { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { devoteeGroups } from '../../data/devoteesData';
import '../../styles/pages/devotees.css';

export default function DevoteeLists() {
  const { lang } = useLanguage();
  const [activeId, setActiveId] = useState(devoteeGroups[0].id);
  const active = devoteeGroups.find((g) => g.id === activeId);
  const ml = lang === 'ml';

  return (
    <section className="band band-silver devotees" id="devotees-2026">
      <div className="band-wide">
        <h2>{ml ? '2026-ലെ വഴിപാട് സമർപ്പകർ' : 'Devotee Offerings 2026'}</h2>
        <div className="devotee-tabs" role="group" aria-label={ml ? 'വഴിപാട് തിരഞ്ഞെടുക്കുക' : 'Choose an offering'}>
          {devoteeGroups.map((g) => (
            <button key={g.id} type="button" aria-pressed={g.id === activeId} onClick={() => setActiveId(g.id)}>
              {g.tab[lang]} <span>{g.names.length}</span>
            </button>
          ))}
        </div>
        <h3 className="devotee-title">{active.title[lang]}</h3>
        <ol className="devotee-list" key={active.id}>
          {active.names.map((p) => (
            <li key={p.n}><span className="no">{p.n}</span><span>{p[lang]}</span></li>
          ))}
        </ol>
      </div>
    </section>
  );
}