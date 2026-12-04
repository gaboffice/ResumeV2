'use client';

import { useCallback, useEffect, useState } from 'react';

import { useLanguage } from '@/components/providers/language-provider';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';

export interface MobilePreview {
  src: string;
  alt: string;
}

export interface FeatureHighlight {
  title: string;
  description: string;
  slide?: number;
}

interface ProjectMobileShowcaseProps {
  name: string;
  images: MobilePreview[];
  highlights: FeatureHighlight[];
}

export function ProjectMobileShowcase({
  name,
  images,
  highlights,
}: ProjectMobileShowcaseProps) {
  const { locale } = useLanguage();
  const isPt = locale === 'pt-BR';
  const [mainApi, setMainApi] = useState<CarouselApi>();
  const [thumbApi, setThumbApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!mainApi) return;
    const index = mainApi.selectedScrollSnap();
    setSelectedIndex(index);
    thumbApi?.scrollTo(index);
  }, [mainApi, thumbApi]);

  useEffect(() => {
    if (!mainApi) return;
    onSelect();
    mainApi.on('select', onSelect);
    mainApi.on('reInit', onSelect);
    return () => {
      mainApi.off('select', onSelect);
      mainApi.off('reInit', onSelect);
    };
  }, [mainApi, onSelect]);

  const activeHighlight = highlights.reduce((active, highlight, index) => {
    if (highlight.slide == null || highlight.slide > selectedIndex) return active;
    return index;
  }, -1);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
      <div className="mx-auto w-full max-w-80 space-y-4 lg:mx-0">
        <div className="bg-muted rounded-[2rem] border p-2 shadow-xs">
          <Carousel
            setApi={setMainApi}
            className="w-full"
            opts={{ duration: 28, align: 'start' }}
          >
            <CarouselContent className="-ml-0">
              {images.map((image, index) => (
                <CarouselItem key={image.src} className="basis-full pl-0">
                  <div className="bg-card relative aspect-[375/812] overflow-hidden rounded-[1.4rem]">
                    <img
                      src={image.src}
                      alt={image.alt}
                      width={375}
                      height={812}
                      draggable={false}
                      className="absolute inset-0 size-full object-contain object-top select-none"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        <p className="text-muted-foreground text-center text-sm leading-5">
          {images[selectedIndex]?.alt}
        </p>

        {images.length > 1 && (
          <Carousel
            setApi={setThumbApi}
            opts={{ containScroll: 'keepSnaps', dragFree: true, duration: 25 }}
            className="w-full"
          >
            <CarouselContent className="-ml-2">
              {images.map((image, index) => (
                <CarouselItem key={image.src} className="basis-1/4 pl-2">
                  <button
                    type="button"
                    onClick={() => mainApi?.scrollTo(index)}
                    aria-label={image.alt}
                    aria-current={index === selectedIndex ? 'true' : undefined}
                    className={cn(
                      'bg-card block w-full overflow-hidden rounded-lg border-2 transition-[opacity,border-color]',
                      index === selectedIndex
                        ? 'border-primary opacity-100'
                        : 'border-transparent opacity-45 hover:opacity-80',
                    )}
                  >
                    <img
                      src={image.src}
                      alt=""
                      width={80}
                      height={174}
                      className="aspect-[375/812] w-full object-cover object-top"
                    />
                  </button>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        )}
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl leading-none">
          {isPt ? 'Destaques' : 'Highlights'}
        </h2>
        <ul className="space-y-3">
          {highlights.map((highlight, index) => {
            const isActive = index === activeHighlight;
            const Tag = highlight.slide == null ? 'div' : 'button';

            return (
              <li key={highlight.title}>
                <Tag
                  type={Tag === 'button' ? 'button' : undefined}
                  onClick={
                    highlight.slide == null
                      ? undefined
                      : () => mainApi?.scrollTo(highlight.slide as number)
                  }
                  className={cn(
                    'border-border w-full space-y-2 rounded-xl border p-5 text-left transition-colors',
                    highlight.slide != null && 'hover:bg-muted/70',
                    isActive && 'border-primary bg-muted',
                  )}
                >
                  <h3 className="text-lg leading-none">{highlight.title}</h3>
                  <p className="text-muted-foreground text-base leading-6">
                    {highlight.description}
                  </p>
                </Tag>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
