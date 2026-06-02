const dictionaries = {
  en: () => import('../dictionaries/en.json').then((module) => module.default),
  ar: () => import('../dictionaries/ar.json').then((module) => module.default),
};

export const getDictionary = async (locale) => {
  const normalizedLocale = ['en', 'ar'].includes(locale) ? locale : 'en';
  return dictionaries[normalizedLocale]();
};
