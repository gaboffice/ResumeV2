'use client';

import { ScrollArea } from '@/components/ui/scroll-area';
import { useLanguage } from '@/components/providers/language-provider';

import { ProjectHeroBrowserFrame } from './project-hero-browser-frame';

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

  return (
    <ProjectHeroBrowserFrame url={url}>
      {imageSrc ? (
        <ScrollArea className="h-[min(78vh,900px)] w-full [&_[data-slot=scroll-area-viewport]>div]:!block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={`${title} ${isPt ? 'preview da homepage' : 'homepage preview'}`}
            className="block h-auto w-full max-w-full"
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
    </ProjectHeroBrowserFrame>
  );
}