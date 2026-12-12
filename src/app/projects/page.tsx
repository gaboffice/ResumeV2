import { Suspense } from 'react';

import { LocaleText } from '@/components/locale-text';
import { ProjectCard } from '@/components/project-card';
import ProjectsTabs from '@/components/sections/projects-tabs';
import { getAllProjects } from '@/lib/projects';

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <section className="hero-padding">
      <div className="container flex flex-col gap-5">
        <LocaleText
          as="h1"
          className="text-3xl md:text-4xl"
          en="Projects & experiments"
          pt="Projetos e experimentos"
        />
        <LocaleText
          as="p"
          className="text-muted-foreground text-lg leading-none"
          en="A selection of tools, products, and experiments I’ve built over the years"
          pt="Uma selecao de ferramentas, produtos e experimentos que construo ao longo dos anos."
        />
      </div>

      <Suspense
        fallback={
          <ul className="bigger-container mt-15 grid gap-x-5 gap-y-10 md:mt-18 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </ul>
        }
      >
        <ProjectsTabs projects={projects} />
      </Suspense>
    </section>
  );
}
