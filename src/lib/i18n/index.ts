export type { Translations } from './translations/types';
export { ru } from './translations/ru';
export { en } from './translations/en';
export { kk } from './translations/kk';

export type Language = 'ru' | 'en' | 'kk';

export const languages: { code: Language; name: string; nativeName: string }[] = [
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'kk', name: 'Kazakh', nativeName: 'Қазақша' },
];

export const defaultLanguage: Language = 'ru';
