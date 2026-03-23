'use client';

import { useEffect } from 'react';

import { useLanguage } from '@/components/providers/language-provider';

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          config: Record<string, unknown>,
          elementId: string,
        ) => unknown;
      };
    };
  }
}

const TRANSLATE_SCRIPT_ID = 'google-translate-script';

const setTranslateLanguage = (language: 'en' | 'pt') => {
  const select = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;

  if (!select || select.value === language) return;

  select.value = language;
  select.dispatchEvent(new Event('change'));
};

export const AutoPageTranslate = () => {
  const { locale } = useLanguage();

  useEffect(() => {
    const targetLanguage = locale === 'pt-BR' ? 'pt' : 'en';

    document.cookie = `googtrans=/en/${targetLanguage}; path=/`;
    document.cookie = `googtrans=/en/${targetLanguage}; domain=.${window.location.hostname}; path=/`;

    const runTranslation = () => {
      setTimeout(() => setTranslateLanguage(targetLanguage), 50);
      setTimeout(() => setTranslateLanguage(targetLanguage), 250);
    };

    const hasGoogleTranslate = Boolean(window.google?.translate?.TranslateElement);
    const scriptAlreadyLoaded = Boolean(document.getElementById(TRANSLATE_SCRIPT_ID));

    if (hasGoogleTranslate) {
      runTranslation();
      return;
    }

    if (!scriptAlreadyLoaded) {
      window.googleTranslateElementInit = () => {
        if (!window.google?.translate?.TranslateElement) return;

        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,pt',
            autoDisplay: false,
          },
          'google_translate_element',
        );
        runTranslation();
      };

      const script = document.createElement('script');
      script.id = TRANSLATE_SCRIPT_ID;
      script.src =
        'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
      return;
    }

    runTranslation();
  }, [locale]);

  return <div id="google_translate_element" className="hidden" aria-hidden="true" />;
};
