import { useLanguage } from '../../hooks/useLanguage';
import { slogans } from '../../data/sloganData';
import goddess from '../../assets/imgs/30.jpg';

// Invocation section above the footer: goddess on the left, all three invocations visible together.
export default function SloganBand() {
  const { t, lang } = useLanguage();
  const linesOf = (s) => (lang === 'ml' ? s.lines : s.translit);
  const shloka = slogans.find((s) => s.id === 'shloka');
  const calls = slogans.filter((s) => s.id !== 'shloka');

  return (
    <section className="am" aria-label={t('slogan.label')}>
      <div className="am-in">
        <figure className="am-shrine">
          <img src={goddess} alt={t('common.templeName')} loading="lazy" />
        </figure>
        <div className="am-body">
          <div className="am-calls">
            {calls.map((s) => (
              <div key={s.id}>
                <p className="am-call" lang={lang}>{linesOf(s)[0]}</p>
                <p className="am-call-mean">{s.meaning[lang]}</p>
              </div>
            ))}
          </div>
          <blockquote className="am-verse">
            <span className="am-om" aria-hidden="true">ॐ</span>
            <p className="am-lines" lang={lang}>{linesOf(shloka).map((l) => <span key={l}>{l}</span>)}</p>
            <p className="am-mean">{shloka.meaning[lang]}</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}