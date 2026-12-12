'use client';

import { useLanguage } from '@/components/providers/language-provider';
import { cn } from '@/lib/utils';

type LocaleTextProps = {
  en: string;
  pt: string;
  className?: string;
  as?: 'span' | 'h1' | 'h2' | 'p';
};

export function LocaleText({
  en,
  pt,
  className,
  as: Tag = 'span',
}: LocaleTextProps) {
  const { locale } = useLanguage();

  return (
    <Tag className={cn('notranslate', className)} translate="no">
      {locale === 'pt-BR' ? pt : en}
    </Tag>
  );
}
