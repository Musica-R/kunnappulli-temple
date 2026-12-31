import { useLanguage } from '../../hooks/useLanguage';
import { galleryItems } from '../../data/galleryData';
import FadeIn from '../animations/FadeIn';
import '../../styles/pages/stories.css';
import img from "../../assets/images/tem1.webp"

export default function StoriesPreserved() {
  const { lang } = useLanguage();
  const tr = (en, ml) => (lang === 'ml' ? ml : en);
  const chapters = [
    { image: '/images/temple-hero.webp', title: tr('Sacred Architecture', 'ക്ഷേത്ര വാസ്തുവിദ്യ'), note: tr('The temple’s built spaces, details and surroundings.', 'ക്ഷേത്ര നിർമ്മിതികളും പരിസരവും.') },
    { image: '/images/god.webp', title: tr('Devotional Moments', 'ഭക്തിനിമിഷങ്ങൾ'), note: tr('A closer look at the sacred presence at the heart of worship.', 'ആരാധനയുടെ കേന്ദ്രമായ ദേവീസാന്നിധ്യം.') },
    { image: galleryItems.find((item) => item.id === 'p64')?.src, title: tr('Living Traditions', 'ജീവിക്കുന്ന പാരമ്പര്യം'), note: tr('Objects and customs that carry devotional memory forward.', 'ഭക്തിസ്മരണ നിലനിർത്തുന്ന ആചാരങ്ങൾ.') },
  ];

  return (
    <section className="stp">
      <div className="stp-in">
        <FadeIn className="stp-head">
          <span>{tr('Exhibition III · Heritage monograph', 'പ്രദർശനം 3')}</span>
          <h2>{tr('Stories Preserved Through Time', 'കാലം കാത്ത കഥകൾ')}</h2>
          <p>{tr('Explore the visual details, devotional spaces and traditions represented in the gallery.', 'ചിത്രശാലയിലെ ദൃശ്യങ്ങളും പാരമ്പര്യങ്ങളും അടുത്തറിയാം.')}</p>
        </FadeIn>
        {chapters.map((c, i) => (
          <FadeIn key={c.title}>
            <article className="stp-row">
              <div className="stp-img"><img src={c.image} alt={c.title} loading="lazy" /></div>
              <div className="stp-text">
                <b aria-hidden="true">{String(i + 1).padStart(2, '0')}</b>
                <small>{tr('Chapter', 'അധ്യായം')} {i + 1}</small>
                <h3>{c.title}</h3>
                <p>{c.note}</p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}