// Photos and videos live in src/assets/images. To add one, drop it there and add a line below
// (and a caption in src/locales/en.extra.js and ml.extra.js).
const files = import.meta.glob('../assets/images/*.{jpg,mp4}', { eager: true, query: '?url', import: 'default' });
const file = (name) => files['../assets/images/' + name];

export const galleryCategories = ['all', 'temple', 'deity', 'events', 'videos'];
export const galleryItems = [
  { id: 'g1', category: 'temple', src: '/images/temple-hero.webp' },
  { id: 'g3', category: 'deity', src: '/images/1.jpg' },
  { id: 'p64', category: 'events', src: file('1.jpg') },
  { id: 'p65', category: 'events', src: file('2.jpg') },
  { id: 'p63', category: 'events', src: file('3.jpg') },
  { id: 'p68', category: 'events', src: file('4.jpg') },
  { id: 'p69', category: 'events', src: file('5.jpg') },
  { id: 'p62', category: 'events', src: file('6.jpg') },
  { id: 'p57', category: 'events', src: file('7.jpg') },
  { id: 'p58', category: 'events', src: file('8.jpg') },
  { id: 'p61', category: 'events', src: file('9.jpg') },
  { id: 'p66', category: 'events', src: file('10.jpg') },
  { id: 'p59', category: 'events', src: file('11.jpg') },
  { id: 'p60', category: 'deity', src: file('12.jpg') },
  // Your three videos: src/assets/images/1.mp4, 2.mp4, 3.mp4
  ...[1, 2, 3].map((n) => ({ id: 'v' + n, category: 'videos', video: file(n + '.mp4') })).filter((v) => v.video),
];