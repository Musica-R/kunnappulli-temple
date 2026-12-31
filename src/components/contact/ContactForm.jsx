import { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { templeData } from '../../data/templeData';
const fields = ['name', 'phone', 'email', 'subject', 'message'];
export default function ContactForm() {
  const { t, lang } = useLanguage();
  const [v, setV] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [errs, setErrs] = useState({});
  const [state, setState] = useState('idle');
  const validate = () => {
    const e = {};
    fields.forEach((f) => { if (f !== 'email' && !v[f].trim()) e[f] = 'required'; });
    if (v.phone && !/^(\+91[\s-]?)?[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g, ''))) e.phone = 'badPhone';
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'badEmail';
    return e;
  };
  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate(); setErrs(e);
    if (Object.keys(e).length) return;
    const text = fields.filter((f) => v[f].trim()).map((f) => `${t('contact.' + f)}: ${v[f].trim()}`).join('\n');
    window.open(`https://wa.me/${templeData.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setState('success');
  };
  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      {fields.map((f) => (
        <label key={f}>{t('contact.' + f)}
          {f === 'message' ? <textarea rows="5" value={v[f]} onChange={(e) => setV({ ...v, [f]: e.target.value })} aria-invalid={!!errs[f]} />
            : <input type={f === 'email' ? 'email' : f === 'phone' ? 'tel' : 'text'} value={v[f]} onChange={(e) => setV({ ...v, [f]: e.target.value })} aria-invalid={!!errs[f]} />}
          {errs[f] && <span className="err" role="alert">{t('contact.' + errs[f])}</span>}
        </label>
      ))}
      <button className="btn btn-red" type="submit">{lang === 'ml' ? 'വാട്സ്ആപ്പിൽ അയക്കുക' : 'Send on WhatsApp'}</button>
      <p className={'status ' + state} role="status">{state === 'success' && (lang === 'ml' ? 'വാട്സ്ആപ്പ് തുറന്ന ശേഷം “അയക്കുക” ബട്ടൺ അമർത്തുക.' : 'Press send in WhatsApp to deliver your message.')}</p>
    </form>
  );
}
