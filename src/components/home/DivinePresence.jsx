import { Link } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import SlideReveal from '../animations/SlideReveal';
import SplitText from '../animations/SplitText';
import SloganEyebrow from '../common/SloganEyebrow';
import deity from '../../assets/images/god.webp';
const more = {
  en: { text: 'Here the Mother is worshipped as Kunnappulli Amma, the eldest of three sister goddesses. Tradition remembers her as the protector who freed her children from smallpox. She holds no property of her own: all that stands here today is the gift of devotees of every caste and creed.',
    points: [['Her sisters', 'Mancheri Bhagavathy at Cherayi and Sathramkavu Bhagavathy at Kanjikkulam.'], ['Her birthday', 'Chithira star every Malayalam month, with Prasada Oottu.'], ['Her guardians', 'Bhairavan and Maruthuveeran, at the north-eastern corner outside the compound wall.']] },
  ml: { text: 'മൂന്ന് സഹോദരി ദേവിമാരിൽ ജ്യേഷ്ഠത്തിയായ കുന്നപ്പുള്ളി അമ്മയായി ഇവിടെ ഭഗവതിയെ ആരാധിക്കുന്നു. വസൂരിയിൽ നിന്ന് മക്കളെ രക്ഷിച്ച അമ്മയാണ്. ഭഗവതിക്ക് സ്വന്തമായി വസ്തുവകകളില്ല; ഇന്നു കാണുന്നതെല്ലാം ജാതിമതഭേദമന്യേ ഭക്തരുടെ സംഭാവനയാണ്.',
    points: [['സഹോദരിമാർ', 'ചെറായിലെ മാഞ്ചേരി ഭഗവതി, കാഞ്ഞിക്കുളത്തെ സത്രംകാവ് ഭഗവതി.'], ['പിറന്നാൾ', 'എല്ലാ മലയാളമാസവും ചിത്ര നാളിൽ പ്രസാദഊട്ടോടെ.'], ['കാവലാൾ', 'മതിൽക്കെട്ടിനു പുറത്ത് വടക്കുകിഴക്കേ മൂലയിൽ ഭൈരവനും മരുതുവീരനും.']] },
};
export default function DivinePresence() {
  const { t, lang } = useLanguage();
  const m = more[lang];
  return (
    <section id="presence" className="divine">
      <div className="divine-inner">
        <figure className="divine-arch"><img src={deity} alt={t('home.presenceTitle')} /></figure>
        <SlideReveal from="right" className="divine-text">
          <SloganEyebrow className="divine-slogan" />
          <SplitText text={t('home.presenceTitle')} className="divine-title" />
          <p>{t('home.presenceBody')}</p>
          <p>{m.text}</p>
          <dl className="divine-points">{m.points.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <Link className="btn btn-silver" to="/offerings">{t('offerings.viewAll')}</Link>
        </SlideReveal>
      </div>
    </section>
  );
}