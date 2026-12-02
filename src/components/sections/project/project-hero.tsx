import Image from 'next/image';
import Link from 'next/link';

import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getServerLocale } from '@/lib/i18n.server';
import { cn } from '@/lib/utils';

interface ProjectHeroProps {
  slug: string;
  name: string;
  liveUrl: string;
  sourceUrl: string;
  coverImage: string;
  longDescription: string;
  wrapperClassName?: string;
  imageClassName?: string;
}

const ProjectHero = async ({
  slug,
  name,
  liveUrl,
  sourceUrl,
  coverImage,
  longDescription,
  wrapperClassName,
  imageClassName,
}: ProjectHeroProps) => {
  const locale = await getServerLocale();
  const isPt = locale === 'pt-BR';
  const isMikeScales = slug === 'mikescales';
  const isVrib = slug === 'vrib';
  const hasScrollablePreview = isMikeScales || isVrib;

  return (
    <section className="hero-padding">
      <div className="container space-y-8 md:space-y-10">
        <h1 className="notranslate text-3xl md:text-4xl" translate="no">
          {name}
        </h1>

        <div className="flex items-center gap-4">
          <Link
            href={liveUrl}
            className="link-underline text-lg leading-none"
            target="_blank"
            rel="noopener noreferrer"
          >
            {isPt ? 'Ver online' : 'View live'}
          </Link>
          <div className="bg-border h-4 w-px" />
          <Link
            href={sourceUrl}
            className="link-underline text-lg leading-none"
            target="_blank"
            rel="noopener noreferrer"
          >
            {isPt ? 'Codigo fonte' : 'Source code'}
          </Link>
        </div>
      </div>
      <div className="bigger-container my-15 md:my-18">
        <Card className="flex aspect-video items-center justify-center overflow-hidden p-0">
          {hasScrollablePreview ? (
            <ScrollArea className="size-full overflow-x-hidden">
              <div className="bg-muted relative min-h-full w-full">
                <img
                  src={
                    isMikeScales
                      ? '/images/projects/mikescales/streamline-home.png'
                      : coverImage
                  }
                  alt={`${name} full page preview`}
                  width={219}
                  height={1024}
                  className="block h-auto w-full object-top"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </ScrollArea>
          ) : (
            <div className={cn('relative size-full', wrapperClassName)}>
              <Image
                src={coverImage}
                alt={name}
                fill
                className={cn('object-cover', imageClassName)}
                priority
              />
            </div>
          )}
        </Card>
      </div>

      <p className="text-muted-foreground container text-lg leading-7">
        {longDescription}
      </p>
    </section>
  );
};

export default ProjectHero;
