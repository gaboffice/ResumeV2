export const LOCALE_COOKIE_NAME = 'site-locale';

export type Locale = 'en' | 'pt-BR';

export const normalizeLocale = (value?: string | null): Locale => {
  if (value === 'pt-BR' || value === 'pt') return 'pt-BR';
  return 'en';
};
