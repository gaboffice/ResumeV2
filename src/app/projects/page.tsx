import ProjectsTabs from '@/components/sections/projects-tabs';
import { getServerLocale } from '@/lib/i18n.server';
import { getAllProjects } from '@/lib/projects';

export default async function ProjectsPage() {
  const locale = await getServerLocale();
  const isPt = locale === 'pt-BR';
  const projects = await getAllProjects();

  return (
    <section className="hero-padding">
      <div className="container flex flex-col gap-5">
        <h1 className="text-3xl md:text-4xl">
          {isPt ? 'Projetos e experimentos' : 'Projects & experiments'}
        </h1>
        <p className="text-muted-foreground text-lg leading-none">
          {isPt
            ? 'Uma selecao de ferramentas, produtos e experimentos que construo ao longo dos anos.'
            : 'A selection of tools, products, and experiments I’ve built over the years'}
        </p>
      </div>

      <ProjectsTabs projects={projects} />
    </section>
  );
}
