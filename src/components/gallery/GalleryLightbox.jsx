import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import ImageOrPlaceholder from './ImageOrPlaceholder';
export default function GalleryLightbox({ items, index, onClose, onChange }) {
  const { t } = useLanguage();
  const open = index !== null;
  const touchX = useRef(null);
  const go = (d) => onChange((index + d + items.length) % items.length);
  useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    document.addEventListener('keydown', key);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  });
  const item = open ? items[index] : null;
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={t('gallery.captions.' + item.id)}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose} onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touchX.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
          <span className="lb-count" aria-hidden="true">{index + 1} / {items.length}</span>
          <button className="lb-btn lb-close" type="button" aria-label={t('gallery.lb.close')} onClick={onClose} autoFocus><X /></button>
          <button className="lb-btn lb-prev" type="button" aria-label={t('gallery.lb.prev')} onClick={(e) => { e.stopPropagation(); go(-1); }}><ChevronLeft /></button>
          <motion.figure key={item.id} className="lb-fig" onClick={(e) => e.stopPropagation()} initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            {item.video
              ? <video src={item.video} poster={item.src} controls autoPlay playsInline />
              : <ImageOrPlaceholder item={item} large />}
            <figcaption>{t('gallery.captions.' + item.id)}</figcaption>
          </motion.figure>
          <button className="lb-btn lb-next" type="button" aria-label={t('gallery.lb.next')} onClick={(e) => { e.stopPropagation(); go(1); }}><ChevronRight /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
