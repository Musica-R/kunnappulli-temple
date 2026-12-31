import { useLayoutEffect } from 'react';
import '../../styles/pages/scrollReveal.css';

// Cards appear one after another; their contents follow inside each card.
const CARDS = '.hof-card, .deity-card, .sd-grid > li, .em article, .stp-row, .price-list li, .bank > div';

const TARGETS = [
  CARDS,
  'img', 'video', 'figure figcaption', '.hof-icon', '.em-icon',
  'h1', 'h2', 'h3', 'h4', 'p', 'dt', 'dd', 'blockquote', '.notes li', '.plain li', '.btn',
].join(',');

// These already have their own animation.
const SKIP = '.leaf, .devotee-list, [role="dialog"]';

// Images come in from these sides in turn.
const SIDES = ['left', 'top', 'right', 'bottom'];

const TEXT_STEP = 180; // ms between text lines
const CARD_STEP = 350; // ms between cards
const PART_STEP = 150; // ms between image, heading and price inside a card
const MAX_DELAY = 2400;

export default function ScrollReveal({ rootId = 'main' }) {
  useLayoutEffect(() => {
    const root = document.getElementById(rootId);
    if (!root || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const seen = new WeakSet();
    let side = 0;

    const finish = (e) => {
      const el = e.target;
      if (el.dataset.rv !== 'in' || !e.animationName.startsWith('rv-')) return;
      delete el.dataset.rv;
      el.style.removeProperty('--rv-delay');
    };

    const io = new IntersectionObserver((entries) => {
      const batch = entries
        .filter((e) => e.isIntersecting)
        .map((e) => e.target)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));

      const cards = new Map(); // card -> { start, parts }
      let next = 0;
      batch.forEach((el) => {
        const card = el.closest(CARDS);
        let delay;
        if (card && cards.has(card)) {
          const info = cards.get(card);
          info.parts += 1;
          delay = info.start + info.parts * PART_STEP;
        } else {
          delay = next;
          if (card) cards.set(card, { start: delay, parts: 0 });
          next += card ? CARD_STEP : TEXT_STEP;
        }
        el.style.setProperty('--rv-delay', `${Math.min(delay, MAX_DELAY)}ms`);
        el.dataset.rv = 'in';
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -12% 0px' });

    const scan = () => {
      root.querySelectorAll(TARGETS).forEach((el) => {
        if (seen.has(el) || el.closest(SKIP)) return;
        seen.add(el);
        if (el.tagName === 'IMG' || el.tagName === 'VIDEO') {
          el.dataset.rvSide = SIDES[side % SIDES.length];
          side += 1;
        }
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