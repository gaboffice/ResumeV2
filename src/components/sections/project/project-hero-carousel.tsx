'use client';

import { useCallback, useEffect, useState } from 'react';

import { Card } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';

import { ProjectHeroBrowserFrame } from './project-hero-browser-frame';

interface ProjectHeroCarouselProps {
  name: string;
  images: string[];
  liveUrl: string;
}

export function ProjectHeroCarousel({
  name,
  images,
  liveUrl,
}: ProjectHeroCarouselProps) {
  const [mainApi, setMainApi] = useState<CarouselApi>();
  const [thumbApi, setThumbApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onThumbClick = useCallback(
    (index: number) => {
      if (!mainApi || !thumbApi) return;
      mainApi.scrollTo(index, false);
    },
    [mainApi, thumbApi],
  );

  const onSelect = useCallback(() => {
    if (!mainApi || !thumbApi) return;
    const index = mainApi.selectedScrollSnap();
    setSelectedIndex(index);
    thumbApi.scrollTo(index);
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

  return (
    <div className="flex w-full flex-col gap-3">
      <ProjectHeroBrowserFrame url={liveUrl}>
        <Carousel
          setApi={setMainApi}
          className="w-full overflow-hidden"
          opts={{ duration: 35, align: 'start' }}
        >
          <CarouselContent className="-ml-0">
            {images.map((src, index) => (
              <CarouselItem
                key={src}
                className="!basis-full !pl-0 backface-hidden [transform:translateZ(0)]"
              >
                <Card className="flex aspect-[1440/1024] items-stretch overflow-hidden rounded-none border-0 p-0 py-0 shadow-none">
                  <img
                    src={src}
                    alt={`${name} preview ${index + 1}`}
                    width={1440}
                    height={1024}
                    draggable={false}
                    className="bg-card block size-full object-cover object-top select-none"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </ProjectHeroBrowserFrame>

      {images.length > 1 && (
        <Carousel
          setApi={setThumbApi}
          opts={{
            containScroll: 'keepSnaps',
            dragFree: true,
            duration: 25,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 flex-row">
            {images.map((src, index) => (
              <CarouselItem
                key={src}
                className="basis-1/5 cursor-pointer pl-2 sm:basis-1/6 lg:basis-1/8"
                onClick={() => onThumbClick(index)}
              >
                <div
                  className={cn(
                    'bg-card relative aspect-video overflow-hidden rounded-lg border-2 transition-[opacity,border-color,transform] duration-300 ease-out',
                    index === selectedIndex
                      ? 'border-primary scale-[1.02] opacity-100'
                      : 'border-transparent opacity-40 hover:opacity-70',
                  )}
                >
                  <img
                    src={src}
                    alt={`${name} thumbnail ${index + 1}`}
                    width={400}
                    height={225}
                    className="size-full object-cover object-top"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      )}
    </div>
  );
}