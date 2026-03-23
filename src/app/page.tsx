import About from '@/components/sections/about';
import Experience from '@/components/sections/experience';
import Hero from '@/components/sections/hero';
import SelectedWork from '@/components/sections/selected-work';
import { StackGrid } from '@/components/stack-grid';

const stack = [
  'typescript',
  'nextjs',
  'figma',
  'nodejs',
  'vercel',
  'tailwind',
  'docker',
  'flyio',
];

export default async function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <StackGrid stack={stack} />
      <About />
      <Experience />
    </>
  );
}
