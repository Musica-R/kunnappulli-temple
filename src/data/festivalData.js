// Source: the temple's handwritten list "2027 special days". image = temple or deity photo until festival photos are added.
export const festivalData = [
  { id: 'makara', date: '2027-01-19', image: '/images/temple-hero.webp', pos: '30% 55%', kollam: { en: 'Makaram 5, 1202', ml: 'മകരം 5, 1202' },
    name: { en: 'Makara Chovva (Pongala)', ml: 'മകരച്ചൊവ്വ (പൊങ്കാല)' },
    desc: { en: 'A special Tuesday in the month of Makaram.', ml: 'മകരമാസത്തിലെ വിശേഷപ്പെട്ട ചൊവ്വാഴ്ച.' } },
  { id: 'kummati', date: '2027-03-03', image: '/images/main-deity.webp', pos: 'center 15%', kollam: { en: 'Kumbham 19, 1202', ml: 'കുംഭം 19, 1202' },
    name: { en: 'Kummati', ml: 'കുമ്മാട്ടി' },
    desc: { en: 'The temple\'s own celebration, remembering the Mother\'s compassion; devotees cook payasam on this day.', ml: 'അമ്മയുടെ കാരുണ്യത്തെ ഓർമ്മിക്കുന്ന ക്ഷേത്രത്തിന്റെ സ്വന്തം ആഘോഷം; ഭക്തർ അന്ന് പായസം വെച്ച് ആചരിക്കുന്നു.' } },
  { id: 'vishu', date: '2027-04-23', image: '/images/temple-hero.webp', pos: '88% 60%', kollam: { en: 'Medam 9, 1202', ml: 'മേടം 9, 1202' },
    name: { en: 'Vishu Vela', ml: 'വിഷുവേല' },
    desc: { en: 'The Vela celebration after Vishu.', ml: 'വിഷുവിനു ശേഷമുള്ള വേല ആഘോഷം.' } },
  { id: 'prathishta', date: '2027-07-11', image: '/images/main-deity.webp', pos: 'center 30%', kollam: { en: 'Mithunam 26, 1202', ml: 'മിഥുനം 26, 1202' },
    name: { en: 'Prathishta Dinam', ml: 'പ്രതിഷ്ഠാദിനം' },
    desc: { en: 'The consecration day, marked with special programmes.', ml: 'പ്രതിഷ്ഠാദിനം, വിശേഷ പരിപാടികളോടെ.' } },
  { id: 'thalappoli', date: '2027-12-16', image: '/images/main-deity.webp', pos: 'center 55%', kollam: { en: 'Vrischikam 30, 1203', ml: 'വൃശ്ചികം 30, 1203' },
    name: { en: 'Thalappoli', ml: 'താലപ്പൊലി' },
    desc: { en: 'Thalappoli is celebrated here with special devotion.', ml: 'താലപ്പൊലി ഇവിടെ പ്രത്യേക ഭക്തിയോടെ ആഘോഷിക്കുന്നു.' } },
];
export const upcoming = (n) => { const today = new Date().toISOString().slice(0, 10); const up = festivalData.filter((f) => f.date >= today); return (up.length ? up : festivalData).slice(0, n); };
export const formatDate = (iso, lang) => new Date(iso + 'T00:00:00').toLocaleDateString(lang === 'ml' ? 'ml-IN' : 'en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
