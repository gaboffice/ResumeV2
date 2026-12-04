import fs from 'fs/promises';
import { compileMDX } from 'next-mdx-remote/rsc';
import path from 'path';

import { Project, ProjectFrontmatter } from '@/lib/types';

const projectsDirectory = path.join(process.cwd(), 'content/projects');

async function versionPublicAsset(assetPath: string): Promise<string> {
  if (!assetPath.startsWith('/')) {
    return assetPath;
  }

  const filePath = path.join(process.cwd(), 'public', assetPath);

  try {
    const { mtimeMs } = await fs.stat(filePath);
    return `${assetPath}?v=${Math.round(mtimeMs)}`;
  } catch {
    return assetPath;
  }
}

async function enrichProjectFrontmatter(
  frontmatter: ProjectFrontmatter,
): Promise<ProjectFrontmatter> {
  const heroPreviews = frontmatter.heroPreviews
    ? await Promise.all(frontmatter.heroPreviews.map(versionPublicAsset))
    : frontmatter.heroPreviews;

  return {
    ...frontmatter,
    image: await versionPublicAsset(frontmatter.image),
    heroPreview: frontmatter.heroPreview
      ? await versionPublicAsset(frontmatter.heroPreview)
      : frontmatter.heroPreview,
    heroPreviews,
    heroInteractiveImage: frontmatter.heroInteractiveImage
      ? await versionPublicAsset(frontmatter.heroInteractiveImage)
      : frontmatter.heroInteractiveImage,
    mobilePreviews: frontmatter.mobilePreviews
      ? await Promise.all(
          frontmatter.mobilePreviews.map(async (preview) => ({
            ...preview,
            src: await versionPublicAsset(preview.src),
          })),
        )
      : frontmatter.mobilePreviews,
    images: await Promise.all(
      frontmatter.images.map(async (image) => ({
        ...image,
        src: await versionPublicAsset(image.src),
      })),
    ),
  };
}

/**
 * Get all project slugs
 */
export async function getProjectSlugs(): Promise<string[]> {
  try {
    const files = await fs.readdir(projectsDirectory);
    const mdxFiles = files.filter((file) => file.endsWith('.mdx'));
    const projects = await Promise.all(
      mdxFiles.map(async (file) => {
        const fullPath = path.join(projectsDirectory, file);
        const fileContents = await fs.readFile(fullPath, 'utf8');
        const { frontmatter } = await compileMDX<ProjectFrontmatter>({
          source: fileContents,
          options: { parseFrontmatter: true },
        });
        return frontmatter.slug;
      }),
    );
    return projects;
  } catch (error) {
    console.error('Error reading projects directory:', error);
    return [];
  }
}

/**
 * Get project by slug
 */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const files = await fs.readdir(projectsDirectory);
    const mdxFiles = files.filter((file) => file.endsWith('.mdx'));

    for (const file of mdxFiles) {
      const fullPath = path.join(projectsDirectory, file);
      const fileContents = await fs.readFile(fullPath, 'utf8');
      const { frontmatter } = await compileMDX<ProjectFrontmatter>({
        source: fileContents,
        options: { parseFrontmatter: true },
      });

      if (frontmatter.slug === slug) {
        return {
          slug,
          content: fileContents,
          frontmatter: await enrichProjectFrontmatter(frontmatter),
        };
      }
    }

    return null;
  } catch (error) {
    console.error(`Error reading project ${slug}:`, error);
    return null;
  }
}

/**
 * Get all projects with their frontmatter
 */
export async function getAllProjects(): Promise<ProjectFrontmatter[]> {
  try {
    const files = await fs.readdir(projectsDirectory);
    const mdxFiles = files.filter((file) => file.endsWith('.mdx'));

    const projects = await Promise.all(
      mdxFiles.map(async (file) => {
        const fullPath = path.join(projectsDirectory, file);
        const fileContents = await fs.readFile(fullPath, 'utf8');
        const { frontmatter } = await compileMDX<ProjectFrontmatter>({
          source: fileContents,
          options: { parseFrontmatter: true },
        });

        return enrichProjectFrontmatter(frontmatter);
      }),
    );

    // Sort by id
    const enriched = await Promise.all(projects);
    return enriched.sort((a, b) => parseInt(a.id) - parseInt(b.id));
  } catch (error) {
    console.error('Error reading all projects:', error);
    return [];
  }
}
