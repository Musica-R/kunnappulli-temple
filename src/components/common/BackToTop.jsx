import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
export default function BackToTop() {
  const { t } = useLanguage();
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 600); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  if (!show) return null;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return <button type="button" className="to-top" aria-label={t('common.top')} onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}><ArrowUp /></button>;
}
