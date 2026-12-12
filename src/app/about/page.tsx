import Link from 'next/link';

import { LocaleText } from '@/components/locale-text';
import { ProjectCard } from '@/components/project-card';
import AboutFavorites from '@/components/sections/about-favorites';
import AboutHero from '@/components/sections/about-hero';
import { StackGrid } from '@/components/stack-grid';
import { getAllProjects } from '@/lib/projects';

const MY_STACK = ['figma', 'figjam', 'notion', 'slack', 'github'];

export default async function AboutPage() {
  const allProjects = await getAllProjects();
  const currentlyBuilding = allProjects.filter((p) =>
    ['oper', 'mikescales'].includes(p.slug),
  );

  return (
    <>
      <AboutHero />

      <AboutFavorites />

      <StackGrid stack={MY_STACK} />

      <section className="section-padding bigger-container space-y-10">
        <div className="container flex items-center justify-between">
          <LocaleText
            as="h2"
            className="text-2xl leading-none"
            en="Currently building"
            pt="Construindo agora"
          />
          <Link
            href="/projects"
            className="link-underline text-lg leading-none"
          >
            <LocaleText en="View all" pt="Ver todos" />
          </Link>
        </div>

        <ul className="grid gap-x-5 gap-y-10 md:grid-cols-2">
          {currentlyBuilding.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </ul>
      </section>
    </>
  );
}
