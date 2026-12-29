import { slogans } from '../../data/sloganData';
// Short gold invocation shown at the top of every page.
import { useLanguage } from '../../hooks/useLanguage';
export default function SloganEyebrow({ className = '' }) {
  const { lang } = useLanguage();
  return <p className={'slogan-eyebrow ' + className} lang={lang}>{lang === 'ml' ? slogans[0].lines[0] : slogans[0].translit[0]}</p>;
}
