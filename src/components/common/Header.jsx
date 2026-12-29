import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { languages } from '../../locales';
const links = [['/', 'home'], ['/history', 'history'], ['/festivals', 'festivals'], ['/gallery', 'gallery'], ['/offerings', 'offerings'], ['/contact', 'contact']];
export default function Header() {
  const { t, lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  useEffect(() => { const f = () => setStuck(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  const nav = (cls) => links.map(([to, k]) => <NavLink key={k} to={to} end={to === '/'} className={cls} onClick={() => setOpen(false)}>{t('navigation.' + k)}</NavLink>);
  return (
    <header className={'site-header' + (stuck ? ' is-stuck' : '')}>
      <Link to="/" className="brand" aria-label={t('common.templeName')}>
        <span className="brand-mark" aria-hidden="true">ॐ</span>
        <span><strong>{t('common.templeName')}</strong><small>{t('common.location')}</small></span>
      </Link>
      <nav className="nav-desktop" aria-label="Main">{nav('nav-link')}</nav>
      <div className="lang-switch" role="group" aria-label={t('common.language')}>
        {languages.map((l) => <button key={l.code} type="button" aria-pressed={lang === l.code} className={lang === l.code ? 'active' : ''} onClick={() => setLang(l.code)}>{l.label}</button>)}
      </div>
      <button className="menu-btn" type="button" aria-label={t('navigation.menu')} aria-expanded={open} onClick={() => setOpen(true)}><Menu /></button>
      <AnimatePresence>
        {open && (
          <motion.div className="drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.4 }}>
            <button className="menu-btn close" type="button" aria-label={t('navigation.close')} onClick={() => setOpen(false)}><X /></button>
            <nav aria-label="Mobile">{nav('drawer-link')}</nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
