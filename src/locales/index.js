import { en as enBase } from './en';
import { ml as mlBase } from './ml';
import { enExtra } from './en.extra';
import { mlExtra } from './ml.extra';
const merge = (a, b) => { const o = { ...a }; for (const k in b) o[k] = b[k] && typeof b[k] === 'object' ? merge(a[k] || {}, b[k]) : b[k]; return o; };
export const translations = { en: merge(enBase, enExtra), ml: merge(mlBase, mlExtra) };
export const languages = [{ code: 'en', label: 'English' }, { code: 'ml', label: 'മലയാളം' }];
