// Photos and videos live in src/assets/images. To add one, drop it there and add a line below
// (and a caption in src/locales/en.extra.js and ml.extra.js).
const files = import.meta.glob('../assets/images/*.{jpg,mp4}', { eager: true, query: '?url', import: 'default' });
const file = (name) => files['../assets/images/' + name];

export const galleryCategories = ['all', 'temple', 'deity', 'events', 'videos'];
export const galleryItems = [
  { id: 'g1', category: 'temple', src: '/images/temple-hero.webp' },
  { id: 'g3', category: 'deity', src: '/images/main-deity.webp' },
  { id: 'p64', category: 'events', src: file('IMG-20261211-WA0064.jpg') },
  { id: 'p65', category: 'events', src: file('IMG-20261211-WA0065.jpg') },
  { id: 'p63', category: 'events', src: file('IMG-20261211-WA0063.jpg') },
  { id: 'p68', category: 'events', src: file('IMG-20261211-WA0068.jpg') },
  { id: 'p69', category: 'events', src: file('IMG-20261211-WA0069.jpg') },
  { id: 'p62', category: 'events', src: file('IMG-20261211-WA0062.jpg') },
  { id: 'p57', category: 'events', src: file('IMG-20261211-WA0057.jpg') },
  { id: 'p58', category: 'events', src: file('IMG-20261211-WA0058.jpg') },
  { id: 'p61', category: 'events', src: file('IMG-20261211-WA0061.jpg') },
  { id: 'p66', category: 'events', src: file('IMG-20261211-WA0066.jpg') },
  { id: 'p59', category: 'events', src: file('IMG-20261211-WA0059.jpg') },
  { id: 'p60', category: 'deity', src: file('IMG-20261211-WA0060.jpg') },
  { id: 'p70', category: 'videos', src: file('VID-20261211-WA0070-poster.jpg'), video: file('VID-20261211-WA0070.mp4') },
  { id: 'p71', category: 'videos', src: file('VID-20261211-WA0071-poster.jpg'), video: file('VID-20261211-WA0071.mp4') },
  { id: 'p72', category: 'videos', src: file('VID-20261211-WA0072-poster.jpg'), video: file('VID-20261211-WA0072.mp4') },
];
