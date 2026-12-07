'use client';

import Link from 'next/link';

import { useLanguage } from '@/components/providers/language-provider';
import { Button } from '@/components/ui/button';
import { CONTACT_EMAIL } from '@/lib/constants';

const Footer = () => {
  const { locale } = useLanguage();
  const isPt = locale === 'pt-BR';

  return (
    <footer className="section-padding container pb-36!">
      <div className="flex flex-col items-center gap-8">
        <Button asChild className="h-auto rounded-md px-8 py-3.5 text-base">
          <Link href="/contact" className="notranslate" translate="no">
            {isPt ? 'Briefing para um trabalho' : 'Start a project'}
          </Link>
        </Button>
        <Link
          href={`mailto:${CONTACT_EMAIL}`}
          className="link-underline notranslate text-lg"
          translate="no"
        >
          {CONTACT_EMAIL}
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
