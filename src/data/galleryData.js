// Photos live in src/assets/imgs. Numbered photos up to 70.JPG are picked up below
// (add captions in src/locales/en.extra.js and ml.extra.js).
const files = import.meta.glob('../assets/imgs/*.{jpg,JPG,jpeg,JPEG,png}', {
  eager: true,
  query: '?url',
  import: 'default'
});

const file = (name) => files['../assets/imgs/' + name];

export const galleryCategories = ['all', 'temple', 'deity', 'events'];

export const galleryItems = [
  { id: 'g1', category: 'temple', src: '/images/temple-hero.webp' },
  { id: 'g3', category: 'deity', src: '/images/1.JPG' },
  { id: 'p64', category: 'events', src: file('2.jpg') },
  { id: 'p65', category: 'events', src: file('3.jpg') },
  { id: 'p63', category: 'events', src: file('4.jpg') },
  { id: 'p68', category: 'events', src: file('5.jpg') },
  { id: 'p69', category: 'events', src: file('6.jpg') },
  { id: 'p62', category: 'events', src: file('7.jpg') },
  { id: 'p57', category: 'events', src: file('8.jpg') },
  { id: 'p58', category: 'events', src: file('9.jpg') },
  { id: 'p61', category: 'events', src: file('10.jpg') },
  { id: 'p66', category: 'events', src: file('11.jpg') },
  { id: 'p59', category: 'events', src: file('12.jpg') },
  { id: 'p60', category: 'deity', src: file('13.jpg') },

  ...Array.from({ length: 42 }, (_, i) => i + 14)
    .map((n) => ({ id: 'n' + n, category: 'events', src: file(n + '.jpg') }))
    .filter((p) => p.src),
];