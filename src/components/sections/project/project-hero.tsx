import Image from 'next/image';
import Link from 'next/link';

import { LocaleText } from '@/components/locale-text';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

import { ProjectHeroCarousel } from './project-hero-carousel';
import { ProjectHeroLivePreview } from './project-hero-live-preview';
import {
  ProjectMobileShowcase,
  type FeatureHighlight,
  type MobilePreview,
} from './project-mobile-showcase';

interface ProjectHeroProps {
  name: string;
  liveUrl: string;
  sourceUrl: string;
  coverImage: string;
  heroPreview?: string;
  heroPreviews?: string[];
  heroInteractiveUrl?: string;
  heroInteractiveImage?: string;
  mobilePreviews?: MobilePreview[];
  featureHighlights?: FeatureHighlight[];
  longDescription: string;
  wrapperClassName?: string;
  imageClassName?: string;
}

const ProjectHero = ({
  name,
  liveUrl,
  sourceUrl,
  coverImage,
  heroPreview,
  heroPreviews,
  heroInteractiveUrl,
  heroInteractiveImage,
  mobilePreviews,
  featureHighlights,
  longDescription,
  wrapperClassName,
  imageClassName,
}: ProjectHeroProps) => {
  const previewImages =
    heroPreviews ?? (heroPreview ? [heroPreview] : undefined);
  const hasBrowserPreview =
    Boolean(heroInteractiveUrl || heroInteractiveImage) ||
    Boolean(previewImages?.length);

  return (
    <section className="hero-padding">
      <div className="container space-y-8 md:space-y-10">
        <h1 className="notranslate text-3xl md:text-4xl" translate="no">
          {name}
        </h1>

        <div className="flex items-center gap-4">
          {!hasBrowserPreview ? (
            <>
              <Link
                href={liveUrl}
                className="link-underline text-lg leading-none"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LocaleText en="View live" pt="Ver online" />
              </Link>
              <div className="bg-border h-4 w-px" />
            </>
          ) : null}
          <Link
            href={sourceUrl}
            className="link-underline text-lg leading-none"
            target={sourceUrl.startsWith('/') ? undefined : '_blank'}
            rel={
              sourceUrl.startsWith('/') ? undefined : 'noopener noreferrer'
            }
          >
            <LocaleText en="Source code" pt="Codigo fonte" />
          </Link>
        </div>
      </div>
      <div className="bigger-container my-15 md:my-18">
        {mobilePreviews?.length ? (
          <ProjectMobileShowcase
            name={name}
            images={mobilePreviews}
            highlights={featureHighlights ?? []}
          />
        ) : heroInteractiveUrl || heroInteractiveImage ? (
          <ProjectHeroLivePreview
            title={name}
            url={heroInteractiveUrl ?? liveUrl}
            imageSrc={heroInteractiveImage}
          />
        ) : previewImages?.length ? (
          <ProjectHeroCarousel
            name={name}
            images={previewImages}
            liveUrl={liveUrl}
          />
        ) : (
          <Card className="flex aspect-video items-center justify-center overflow-hidden p-0">
            <div className={cn('relative size-full', wrapperClassName)}>
              <Image
                src={coverImage}
                alt={name}
                fill
                className={cn('object-cover', imageClassName)}
                priority
              />
            </div>
          </Card>
        )}
      </div>

      <p className="text-muted-foreground container text-lg leading-7">
        {longDescription}
      </p>
    </section>
  );
};

export default ProjectHero;