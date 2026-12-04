import About from '@/components/sections/about';
import Experience from '@/components/sections/experience';
import Hero from '@/components/sections/hero';
import SelectedWork from '@/components/sections/selected-work';
import { StackGrid } from '@/components/stack-grid';

const stack = ['figma', 'figjam', 'notion', 'slack', 'github'];

export default async function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <StackGrid stack={stack} inset />
      <About />
      <Experience />
    </>
  );
}
