import fs from 'fs/promises';
import { compileMDX } from 'next-mdx-remote/rsc';
import path from 'path';

import { Project, ProjectFrontmatter } from '@/lib/types';

const projectsDirectory = path.join(process.cwd(), 'content/projects');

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
          frontmatter,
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

        return frontmatter;
      }),
    );

    // Sort by id
    return projects.sort((a, b) => parseInt(a.id) - parseInt(b.id));
  } catch (error) {
    console.error('Error reading all projects:', error);
    return [];
  }
}
