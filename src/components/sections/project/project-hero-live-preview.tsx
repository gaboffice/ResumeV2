'use client';

import { ExternalLink } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useLanguage } from '@/components/providers/language-provider';

interface ProjectHeroLivePreviewProps {
  title: string;
  url: string;
  imageSrc?: string;
}

export function ProjectHeroLivePreview({
  title,
  url,
  imageSrc,
}: ProjectHeroLivePreviewProps) {
  const { locale } = useLanguage();
  const isPt = locale === 'pt-BR';
  const displayHost = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <Card className="bg-card overflow-hidden rounded-3xl border p-0 shadow-xs">
      <div className="bg-muted/40 flex flex-wrap items-center gap-3 border-b px-4 py-3 md:px-5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="bg-muted-foreground/25 size-2.5 rounded-full" />
          <span className="bg-muted-foreground/35 size-2.5 rounded-full" />
          <span className="bg-muted-foreground/45 size-2.5 rounded-full" />
        </div>
        <p className="bg-background text-muted-foreground min-w-0 flex-1 truncate rounded-lg border px-3 py-1.5 text-xs md:text-sm">
          {displayHost}
        </p>
        <Button variant="outline" size="sm" className="shrink-0" asChild>
          <Link href={url} target="_blank" rel="noopener noreferrer">
            {isPt ? 'Abrir site' : 'Open site'}
            <ExternalLink className="size-3.5" />
          </Link>
        </Button>
      </div>
      <div className="bg-muted relative">
        {imageSrc ? (
          <ScrollArea className="h-[min(78vh,900px)] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt={`${title} ${isPt ? 'preview da homepage' : 'homepage preview'}`}
              className="block h-auto w-full"
              decoding="async"
            />
          </ScrollArea>
        ) : (
          <iframe
            src={url}
            title={`${title} ${isPt ? 'preview interativo' : 'interactive preview'}`}
            className="block h-[min(78vh,900px)] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          />
        )}
      </div>
    </Card>
  );
}