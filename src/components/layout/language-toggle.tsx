'use client';

import { useLanguage } from '@/components/providers/language-provider';
import { type Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const options: Array<{ label: string; value: Locale }> = [
  { label: 'PT', value: 'pt-BR' },
  { label: 'EN', value: 'en' },
];

export const LanguageToggle = () => {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="bg-muted dark:bg-background flex h-10 w-[74px] items-center rounded-full p-[3px] dark:border">
      {options.map((option) => {
        const isActive = locale === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setLocale(option.value)}
            className={cn(
              'notranslate flex h-full flex-1 items-center justify-center rounded-full px-2 text-sm transition-colors',
              isActive
                ? 'bg-background text-foreground shadow-xs dark:bg-foreground dark:text-background'
                : 'text-foreground/80 hover:text-foreground dark:text-muted-foreground dark:hover:text-foreground',
            )}
            aria-pressed={isActive}
            aria-label={`Switch language to ${option.label}`}
            translate="no"
          >
            <span className="notranslate" translate="no">
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
