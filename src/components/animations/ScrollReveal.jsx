import { useLayoutEffect } from 'react';
import '../../styles/pages/scrollReveal.css';

const TARGETS = [
  // cards and rows
  '.hof-card', '.deity-card', '.sd-grid > li', '.em article', '.stp-row', '.price-list li', '.bank > div',
  // contents: image / icon first, then text
  'img', 'video', '.hof-icon', '.em-icon', 'h1', 'h2', 'h3', 'h4', 'p', '.notes li', '.plain li', '.btn',
].join(',');

// These already have their own animation.
const SKIP = '.leaf, .devotee-list, [role="dialog"]';

const STEP = 130; // ms between items
const MAX_DELAY = 1400;

export default function ScrollReveal({ rootId = 'main' }) {
  useLayoutEffect(() => {
    const root = document.getElementById(rootId);
    if (!root || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const seen = new WeakSet();

    const finish = (e) => {
      const el = e.target;
      if (el.dataset.rv !== 'in' || !e.animationName.startsWith('rv-')) return;
      delete el.dataset.rv;
      el.style.removeProperty('--rv-delay');
    };

    const io = new IntersectionObserver((entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .map((e) => e.target)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
        .forEach((el, i) => {
          el.style.setProperty('--rv-delay', `${Math.min(i * STEP, MAX_DELAY)}ms`);
          el.dataset.rv = 'in';
          io.unobserve(el);
        });
    }, { rootMargin: '0px 0px -5% 0px' });

    const scan = () => {
      root.querySelectorAll(TARGETS).forEach((el) => {
        if (seen.has(el) || el.closest(SKIP)) return;
        seen.add(el);
        el.dataset.rv = 'wait';
        io.observe(el);
      });
    };

    scan();
    const mo = new MutationObserver(scan); // new page, tab or slide
    mo.observe(root, { childList: true, subtree: true });
    root.addEventListener('animationend', finish);

    return () => {
      mo.disconnect();
      io.disconnect();
      root.removeEventListener('animationend', finish);
      root.querySelectorAll('[data-rv]').forEach((el) => delete el.dataset.rv);
    };
  }, [rootId]);

  return null;
}