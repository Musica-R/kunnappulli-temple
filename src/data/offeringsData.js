// Source: Parayeduppu 2027 brochure, page 15. [malayalam, english, price in INR | null = varies with market price]
const g = (a) => a.map(([ml, en, price], i) => ({ n: i + 1, ml, en, price }));
export const generalOfferings = g([
  ['പുഷ്പാഞ്ജലി', 'Pushpanjali', 10], ['രക്തപുഷ്പാഞ്ജലി', 'Rakta Pushpanjali', 10], ['നെയ് വിളക്ക്', 'Ghee lamp (Neyvilakku)', 15], ['വിളക്കു മാല', 'Lamp garland (Vilakku Mala)', 30],
  ['നിറമാല', 'Niramala', 500], ['മുട്ടറുക്കൽ', 'Muttarukkal (coconut breaking)', 10], ['സൂക്തപുഷ്പാഞ്ജലി', 'Sooktha Pushpanjali', 20], ['കഠിന പായസം', 'Kadina Payasam', 100],
  ['പാൽപായസം', 'Palpayasam (milk payasam)', 100], ['ത്രിമധുരം', 'Trimadhuram', 70], ['വെള്ളനിവേദ്യം', 'Vella Nivedyam', 50], ['ചോറൂൺ', 'Choroon (first rice-feeding)', 200],
  ['ത്രികാല പൂജ', 'Trikala Pooja', 1000], ['ഭഗവത്സേവ', 'Bhagavathi Seva', 200], ['വിവാഹം', 'Vivaham (marriage)', 1200], ['മാലയിടൽ', 'Malayidal (garlanding)', 20],
  ['കെട്ടുനിറ', 'Kettunira', 20], ['നടതള്ളൽ', 'Nadathallal', 100], ['തിരുതാടക്ക് പണം', 'Thiruthadakku Panam', 200], ['താലിക്ക് പണം', 'Thalikku Panam', 800],
  ['താലി ചാർത്തൽ', 'Thali Charthal', 100], ['ആൾ രൂപത്തിന് പണം', 'Aal Roopathinu Panam', 60], ['ആൾ രൂപം ചാർത്തൽ', 'Aal Roopam Charthal', 20], ['പട്ടിന് പണം', 'Pattinu Panam', 100],
  ['പട്ട് ചാർത്തൽ', 'Pattu Charthal', 30], ['നിലവിളക്കിന് പണം', 'Nilavilakkinu Panam', 200], ['നിലവിളക്ക് ചാർത്തൽ', 'Nilavilakku Charthal', 50], ['ഗോളക', 'Golaka', 100],
  ['ദാരികാവധം പാട്ട്', 'Darikavadham Pattu', 250], ['ദാരികാവധം പാട്ട് (വെളിച്ചപ്പാട് സഹിതം)', 'Darikavadham Pattu (with Velichappadu)', 500], ['കൂടി പാർക്കൽ (വെളിച്ചപ്പാട് കൽപ്പന)', 'Koodi Parkkal (Velichappadu\'s decree)', 300],
  ['ചുറ്റുവിളക്ക്', 'Chuttuvilakku', 3000], ['ചുറ്റുവിളക്ക് (മുൻവശം)', 'Chuttuvilakku (front side)', 1500], ['ദീപസ്തംഭം തെളിയിക്കൽ', 'Deepasthambham lighting', 1100],
  ['ചുറ്റുവിളക്ക് (വൃശ്ചികമാസം)', 'Chuttuvilakku (Vrischikam month)', null], ['കളംപാട്ട്', 'Kalampattu', null], ['കൂത്ത്', 'Koothu', null], ['ഉദയാസ്തമന പൂജ', 'Udayasthamana Pooja', null],
]);
const grp = (ml, en, items) => ({ title: { ml, en }, items: items.map(([m, e, price]) => ({ ml: m, en: e, price })) });
export const subDeityOfferings = [
  grp('ഗണപതി', 'Ganapathy', [['ഒറ്റപ്പം', 'Ottappam', 100], ['ഗണപതി ഹോമം', 'Ganapathy Homam', 100], ['കറുകമാല', 'Karuka Mala', 100]]),
  grp('അയ്യപ്പൻ', 'Ayyappan', [['എള്ളുതിരി', 'Ellu Thiri', 15], ['നീരാഞ്ജനം', 'Neeranjanam', 75]]),
  grp('നാഗങ്ങൾ', 'Nagas', [['വെള്ളരി', 'Vellari', 700], ['നൂറും പാലും', 'Noorum Paalum', 100]]),
  grp('ഹനുമാൻ', 'Hanuman', [['വെറ്റിലമാല', 'Vettila Mala', 80], ['വടമാല', 'Vadamala', 400], ['അവിൽ നിവേദ്യം', 'Aval Nivedyam', 100]]),
  grp('ഭൈരവ സ്വാമി', 'Bhairava Swami', [['ഗുരുതി പൂജ', 'Guruthi Pooja', 2000], ['കഠിന പായസം', 'Kadina Payasam', 100]]),
];
// "Muppettu Njayar" special offerings (banner). No prices were printed on the banner.
export const specialOfferings = [
  grp('ഭഗവതിക്ക്', 'For Bhagavathy', [['ത്രികാല പൂജ', 'Trikala Pooja'], ['നിറമാല', 'Niramala']]),
  grp('ഗണപതിക്ക്', 'For Ganapathy', [['ഗണപതി ഹോമം', 'Ganapathy Homam'], ['കറുകമാല', 'Karuka Mala'], ['ഒറ്റപ്പം', 'Ottappam']]),
  grp('അയ്യപ്പസ്വാമിക്ക്', 'For Ayyappa Swami', [['എള്ളുതിരി', 'Ellu Thiri'], ['നീരാഞ്ജനം', 'Neeranjanam']]),
  grp('നാഗങ്ങൾക്ക്', 'For the Nagas', [['നൂറും പാലും', 'Noorum Paalum'], ['വെള്ളരി', 'Vellari']]),
  grp('ഹനുമാൻ സ്വാമിക്ക്', 'For Hanuman Swami', [['വടമാല', 'Vadamala'], ['വെറ്റിലമാല', 'Vettila Mala'], ['അവിൽ നിവേദ്യം', 'Aval Nivedyam']]),
];
