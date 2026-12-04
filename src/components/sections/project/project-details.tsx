import Image from 'next/image';

import { Card, CardContent } from '@/components/ui/card';
import { getServerLocale } from '@/lib/i18n.server';
import { ProjectImage } from '@/lib/types';
import { cn } from '@/lib/utils';

const ProjectDetails = async ({
  images,
  additionalDescription,
  highlights,
  showHighlights = true,
}: ProjectDetailsProps) => {
  const locale = await getServerLocale();
  const isPt = locale === 'pt-BR';
  const topImages = images.slice(0, 2);
  const middleImages = images.slice(2, 5);

  return (
    <section className="section-padding bigger-container pt-0!">
      {/* Top 2 images */}
      <div className="space-y-15 md:space-y-18">
        {topImages.map((image, index) => (
          <ImageCard key={index} image={image} />
        ))}
      </div>

      {/* Additional Description */}
      <p className="text-muted-foreground hero-padding container text-lg">
        {additionalDescription}
      </p>

      {middleImages.length > 0 && (
      <div className="hero-padding space-y-15 pt-0! md:space-y-18">
        {/* First row: 2 columns */}
        <div className="grid gap-10 md:grid-cols-2">
          {middleImages.slice(0, 2).map((image, index) => (
            <ImageCard key={index + 2} image={image} />
          ))}
        </div>
        {/* Second row: full width */}
        {middleImages[2] ? <ImageCard image={middleImages[2]} /> : null}
      </div>
      )}

      {showHighlights ? (
      <div className="container space-y-10">
        <h2 className="text-2xl leading-none">{isPt ? 'Destaques' : 'Highlights'}</h2>
        <ul className="text-muted-foreground ms-7 space-y-2 text-lg">
          {highlights.map((highlight, index) => (
            <li key={index} className="list-disc">
              {highlight}
            </li>
          ))}
        </ul>
      </div>
      ) : null}
    </section>
  );
};

export default ProjectDetails;

interface ProjectDetailsProps {
  images: ProjectImage[];
  additionalDescription: string;
  highlights: string[];
  showHighlights?: boolean;
}

const ImageCard = ({ image }: { image: ProjectImage }) => {
  const imageFill = image.wrapperClassName?.includes('image-fill');

  return (
  <div className="flex flex-col gap-5">
    <Card
      className={cn(
        'flex items-center justify-end overflow-clip md:h-80 md:justify-center',
        image.wrapperClassName,
      )}
    >
      <CardContent
        className={cn('relative', imageFill && 'w-full p-0')}
      >
        {imageFill ? (
          <div
            className="relative w-full"
            style={{ aspectRatio: `${image.width} / ${image.height}` }}
          >
            <Image
              src={image.src}
              alt={image.caption || ''}
              fill
              sizes="(max-width: 768px) 100vw, min(100vw, 896px)"
              className={cn('object-cover', image.className)}
            />
          </div>
        ) : (
          <Image
            src={image.src}
            alt={image.caption || ''}
            width={image.width}
            height={image.height}
            className={image.className}
          />
        )}
      </CardContent>
    </Card>
    {image.caption && (
      <p className="text-muted-foreground text-center text-base">
        {image.caption}
      </p>
    )}
  </div>
  );
};
