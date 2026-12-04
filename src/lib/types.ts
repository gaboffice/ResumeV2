export interface ProjectImage {
  src: string;
  caption?: string;
  className?: string;
  wrapperClassName?: string;
  width: number;
  height: number;
}

export interface ProjectMobilePreview {
  src: string;
  alt: string;
}

export interface ProjectFeatureHighlight {
  title: string;
  description: string;
  slide?: number;
}

export interface ProjectFrontmatter {
  id: string;
  name: string;
  slug: string;
  description: string;
  href: string;
  image: string;
  heroPreview?: string;
  heroPreviews?: string[];
  heroInteractiveUrl?: string;
  heroInteractiveImage?: string;
  mobilePreviews?: ProjectMobilePreview[];
  featureHighlights?: ProjectFeatureHighlight[];
  wrapperClassName?: string;
  imageClassName?: string;
  cardClassName?: string;
  category: 'featured' | 'open-source' | 'personal';
  // Extended fields for project detail page
  liveUrl: string;
  sourceUrl: string;
  longDescription: string;
  additionalDescription: string;
  stack: string[];
  images: ProjectImage[];
  highlights: string[];
  moreProjects: string[];
}

export interface Project {
  slug: string;
  content: string;
  frontmatter: ProjectFrontmatter;
}

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  description: string;
  date: string;
  pinned?: boolean;
}

export interface Article {
  slug: string;
  content: string;
  frontmatter: ArticleFrontmatter;
}
